import MainBanner from "@/components/MainBanner/MainBanner";
import PromoBanners from "@/components/PromoBanners/PromoBanners";
import MedicineStores from "@/components/MedicineStores/MedicineStores";
import AddPharmacyPromo from "@/components/AddPharmacyPromo/AddPharmacyPromo";
import Features from "@/components/Features/Features";
import Reviews from "@/components/Reviews/Reviews";

export default function HomePage() {
    return (
        <>
            <MainBanner />
            <PromoBanners />
            <MedicineStores />
            <AddPharmacyPromo />
            <Features />
            <Reviews />
        </>
    );
}