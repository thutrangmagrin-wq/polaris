import { FuturePrediction } from "@/components/analysis/FuturePrediction";
import { getTranslations } from "next-intl/server";

export default async function MarketAnalysisPage({ params }: { params: Promise<{ locale: string }> }) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { locale } = await params;
  
  // Example of using translations if needed in the future
  // const t = await getTranslations('MarketAnalysis');

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6">
      <div className="mb-2">
        <h1 className="text-3xl font-black tracking-tight mb-2">Phân Tích & Dự Báo Thị Trường</h1>
        <p className="text-muted-foreground text-sm">
          Báo cáo AI chuyên sâu về các xu hướng vĩ mô và tài chính, lấy dữ liệu từ các nguồn đáng tin cậy đã được xác thực 100%.
        </p>
      </div>
      
      <FuturePrediction />
    </div>
  );
}
