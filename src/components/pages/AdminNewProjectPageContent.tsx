import NewProjectForm from "@/components/projects/NewProjectForm";

export default function AdminNewProjectPageContent() {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Create New Project</h1>
      <NewProjectForm />
    </div>
  );
}
