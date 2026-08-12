import CourseForm from "../CourseForm";
import { createCourse } from "../actions";

export const dynamic = "force-dynamic";

export default function NuevoCursoPage() {
  return (
    <div>
      <h1>Nuevo curso</h1>
      <CourseForm action={createCourse} />
    </div>
  );
}
