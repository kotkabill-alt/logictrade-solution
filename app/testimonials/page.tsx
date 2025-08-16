import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';

export default function Testimonials() {
  return (
    <div className="flex flex-col w-full min-h-screen items-center justify-between fancy-overlay">
      <Header />

      <div className="w-full flex flex-col items-center my-12">
        <section className="w-full p-6 container-narrow">
          <h1 className="text-4xl font-semibold leading-tight md:leading-tight max-w-xs sm:max-w-none md:text-6xl fancy-heading">
            Отзывы наших клиентов
          </h1>

          <p className="mt-6 md:text-xl">
            Мы гордимся доверием наших клиентов и всегда стремимся обеспечить
            лучший сервис. Вот что говорят о работе с LogicTrade Solution:
          </p>

          <p className="mt-6 md:text-xl">
            "Благодаря LogicTrade Solution мы быстро вышли на рынок ЕС без
            задержек и штрафов. Полный цикл логистических услуг под ключ помог с
            оформлением документов, таможней и сертификацией. Очень доволен
            результатом и профессионализмом команды!"
          </p>

          <p className="mt-6 md:text-xl">
            "Порекомендовали LogicTrade Solution нашим партнерам, и они остались
            очень довольны. Работа с ними — это быстро, надежно и без хлопот.
            Бесплатная консультация помогла определиться с оптимальной
            стратегией выхода на рынок."
          </p>

          <p className="mt-6 md:text-xl">
            "Через LogicTrade Solution я получил полный спектр логистических
            услуг, что значительно сэкономило время. Консультации и поддержка на
            каждом этапе — высший уровень."
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
