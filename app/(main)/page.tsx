import MainBanner from "@/components/MainBanner/MainBanner";
import PromoBanners from "@/components/PromoBanners/PromoBanners";
import MedicineStores from "@/components/MedicineStores/MedicineStores";

export default function HomePage() {
    return (
        <>
            <MainBanner />
            <PromoBanners />
            <MedicineStores />
        </>
    );
}