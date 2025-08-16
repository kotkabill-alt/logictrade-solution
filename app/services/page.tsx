import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';

export default function Services() {
  return (
    <div className="flex flex-col w-full min-h-screen items-center justify-between fancy-overlay">
      <Header />

      <div className="w-full flex flex-col items-center my-12">
        <section className="w-full p-6 container-narrow">
          <h1 className="text-4xl font-semibold leading-tight md:leading-tight max-w-xs sm:max-w-none md:text-6xl fancy-heading">
            Услуги логистики для европейского рынка
          </h1>

          <p className="mt-6 md:text-xl">
            Обеспечьте легкий и быстрый выход на рынок ЕС с помощью решений от
            LogicTrade Solution. Мы предлагаем полный цикл логистических услуг
            под ключ, включая оформление всех необходимых документов, таможенное
            оформление, сертификацию продукции и доставку прямо к вашему
            клиенту.
          </p>

          <p className="mt-6 md:text-xl">
            Наши эксперты гарантируют отсутствие задержек и штрафов благодаря
            профессиональному подходу и вниманию к деталям. Бесплатная
            консультация поможет вам выбрать оптимальные решения для вашего
            бизнеса и ускорить выход продукции на европейский рынок.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
