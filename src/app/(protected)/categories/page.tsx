import { getUserId } from "@/lib/get-user";
import { prisma } from "@/lib/db";
import CategoryForm from "@/components/category-form";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default async function CategoriesPage() {
  const userId = await getUserId();
  const categories = await prisma.category.findMany({
    where: { userId },
  });
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Categorias</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <CategoryForm />
          <div className="flex flex-col gap-2">
            <p>Tus Categorias</p>
            {categories.map((category) => (
              <div key={category.id} className="border rounded px-3 py-2">
                {category.name}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
