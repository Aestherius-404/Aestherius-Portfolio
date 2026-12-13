"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { deleteProjectImage, uploadProjectImage } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const projectFieldsSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  slug: z
    .string()
    .trim()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers, and hyphens in the slug"
    ),
  description: z.string().trim().min(1, "Description is required"),
  content: z.string().min(1, "Content is required")
});

type ProjectActionState = { ok: boolean; error: string };

class ProjectInputError extends Error {}

function getTextField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function getOptionalTextField(formData: FormData, name: string): string | null {
  const value = formData.get(name);
  if (value === null) return null;
  if (typeof value !== "string") {
    throw new ProjectInputError(`${name} must be text`);
  }
  return value.trim() || null;
}

function getImageFile(formData: FormData): File | null {
  const value = formData.get("image");
  if (value === null || value === "") return null;
  if (typeof value === "string") {
    throw new ProjectInputError("Image must be an uploaded file");
  }
  return value.size > 0 ? value : null;
}

function parseProjectFields(formData: FormData) {
  const result = projectFieldsSchema.safeParse({
    title: getTextField(formData, "title"),
    slug: getTextField(formData, "slug"),
    description: getTextField(formData, "description"),
    content: getTextField(formData, "content")
  });

  if (!result.success) {
    throw new ProjectInputError(result.error.issues[0]?.message ?? "Invalid project details");
  }

  return {
    ...result.data,
    liveUrl: getOptionalTextField(formData, "liveUrl"),
    githubUrl: getOptionalTextField(formData, "githubUrl"),
    featured: formData.get("featured") === "on" || formData.get("featured") === "true"
  };
}

function revalidateProjectPages() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath("/projects/[slug]", "page");
}

async function cleanupUploadedImage(imageUrl: string) {
  try {
    await deleteProjectImage(imageUrl);
  } catch (error) {
    console.error("Could not clean up an uploaded project image", error);
  }
}

export async function listProjects() {
  await requireAdmin();
  return prisma.project.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getProjectById(id: string) {
  await requireAdmin();
  if (!id.trim()) throw new Error("Project ID is required");

  return prisma.project.findUnique({ where: { id } });
}

export async function createProject(
  _previousState: ProjectActionState,
  formData: FormData
): Promise<ProjectActionState> {
  await requireAdmin();

  try {
    const fields = parseProjectFields(formData);
    const file = getImageFile(formData);
    let imageUrl = getOptionalTextField(formData, "imageUrl");
    let uploadedImageUrl: string | null = null;

    if (file) {
      uploadedImageUrl = await uploadProjectImage(file);
      imageUrl = uploadedImageUrl;
    }

    try {
      await prisma.project.create({
        data: { ...fields, imageUrl }
      });
    } catch (error) {
      if (uploadedImageUrl) await cleanupUploadedImage(uploadedImageUrl);
      throw error;
    }

    revalidateProjectPages();
    return { ok: true, error: "" };
  } catch (error) {
    if (error instanceof ProjectInputError) {
      return { ok: false, error: error.message };
    }
    throw error;
  }
}

export async function updateProject(
  _previousState: ProjectActionState,
  formData: FormData
): Promise<ProjectActionState> {
  await requireAdmin();

  const id = getTextField(formData, "id").trim();
  if (!id) return { ok: false, error: "Project ID is required" };

  try {
    const fields = parseProjectFields(formData);
    const file = getImageFile(formData);
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) return { ok: false, error: "Project not found" };

    let imageUrl = formData.has("imageUrl")
      ? getOptionalTextField(formData, "imageUrl")
      : project.imageUrl;
    let uploadedImageUrl: string | null = null;

    if (file) {
      uploadedImageUrl = await uploadProjectImage(file);
      imageUrl = uploadedImageUrl;
    }

    try {
      await prisma.project.update({
        where: { id },
        data: { ...fields, imageUrl }
      });
    } catch (error) {
      if (uploadedImageUrl) await cleanupUploadedImage(uploadedImageUrl);
      throw error;
    }

    revalidateProjectPages();

    if (project.imageUrl && project.imageUrl !== imageUrl) {
      try {
        await deleteProjectImage(project.imageUrl);
      } catch (error) {
        console.error("Project updated, but its previous image could not be deleted", error);
        throw new Error("Project updated, but its previous image could not be deleted");
      }
    }

    return { ok: true, error: "" };
  } catch (error) {
    if (error instanceof ProjectInputError) {
      return { ok: false, error: error.message };
    }
    throw error;
  }
}

export async function deleteProject(id: string) {
  await requireAdmin();
  if (!id.trim()) throw new Error("Project ID is required");

  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) throw new Error("Project not found");

  await prisma.project.delete({ where: { id } });
  revalidateProjectPages();

  if (project.imageUrl) {
    try {
      await deleteProjectImage(project.imageUrl);
    } catch (error) {
      console.error("Project deleted, but its image could not be removed", error);
      throw new Error("Project deleted, but its image could not be removed");
    }
  }

  redirect("/admin/projects?deleted=1");
}
