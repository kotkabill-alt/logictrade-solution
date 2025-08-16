import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';

export default function Tariffs() {
  return (
    <div className="flex flex-col w-full min-h-screen items-center justify-between fancy-overlay">
      <Header />

      <div className="w-full flex flex-col items-center my-12">
        <section className="w-full p-6 container-narrow">
          <h1 className="text-4xl font-semibold leading-tight md:leading-tight max-w-xs sm:max-w-none md:text-6xl fancy-heading">
            Тарифы
          </h1>

          <p className="mt-6 md:text-xl">
            Обеспечьте легкий выход на рынок ЕС с LogicTrade Solution. Наши
            тарифные планы предоставляют полный цикл логистических услуг под
            ключ, включая оформление документов, таможенное оформление,
            сертификацию и доставку. Мы гарантируем отсутствие задержек и
            штрафов, что позволяет вашему бизнесу развиваться без лишних хлопот.
          </p>

          <p className="mt-6 md:text-xl">
            Свяжитесь с нами для бесплатной консультации и выбора подходящего
            тарифа, чтобы максимально эффективно реализовать свои логистические
            задачи и выйти на новый уровень рынка.
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
