import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';

export default function Faq() {
  return (
    <div className="flex flex-col w-full min-h-screen items-center justify-between fancy-overlay">
      <Header />

      <div className="w-full flex flex-col items-center my-12">
        <section className="w-full p-6 container-narrow">
          <h1 className="text-4xl font-semibold leading-tight md:leading-tight max-w-xs sm:max-w-none md:text-6xl fancy-heading">
            Часто задаваемые вопросы (FAQ)
          </h1>

          <p className="mt-6 md:text-xl">
            Как мы можем помочь вам быстро выйти на рынок Европейского союза?
            LogicTrade Solution предоставляет полный цикл логистических услуг
            под ключ, исключая задержки и штрафы. От оформления документов до
            доставки — мы обеспечиваем полноценную поддержку на каждом этапе.
          </p>

          <p className="mt-6 md:text-xl">
            Какие услуги входят в ваш комплекс решений? В наш пакет входит
            оформление всех необходимых документов, таможенное оформление,
            сертификация продукции и организация надежной доставки по всему
            Европейскому союзу. Мы заботимся о соблюдении всех нормативов и
            правил.
          </p>

          <p className="mt-6 md:text-xl">
            Предлагаете ли вы консультации перед началом сотрудничества? Да, мы
            предоставляем бесплатные консультации, чтобы помочь вам понять все
            нюансы выхода на рынок ЕС и сформировать наиболее эффективный план
            действий.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
