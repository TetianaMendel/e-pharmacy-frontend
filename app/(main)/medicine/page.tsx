import MedicineList from "@/components/MedicineList/MedicineList";

interface MedicinePageProps {
  searchParams: Promise<{
    discount?: string | string[];
  }>;
}

export default async function MedicinePage({
  searchParams,
}: MedicinePageProps) {
  const { discount } = await searchParams;

  const discountValue =
    typeof discount === "string" && discount.trim() !== ""
      ? Number(discount)
      : undefined;

  return (
    <section>
      <div className="container">
        <h1>All medicine</h1>

        <MedicineList discount={discountValue} />
      </div>
    </section>
  );
}