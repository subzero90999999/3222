const CakeCard = ({ image, title, description, price }) => (
  <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-full transition-transform hover:scale-[1.02] border border-gray-50">
    <div className="h-60 overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover"
      />
    </div>
    
    <div className="p-8 flex flex-col  text-left">
      <h3 className="text-2xl font-bold text-gray-800 mb-3">
        {title}
      </h3>
      <p className="text-gray-500 text-base leading-relaxed mb-8 flex">
        {description}
      </p>
      
      <div className="mt-auto">
        <p className="text-2xl font-semibold text-gray-800 mb-5">
          {price} ₽/шт.
        </p>
        <button className="w-full bg-[#FFD954] hover:bg-[#f7cc3d] text-gray-900 font-bold py-4 px-6 rounded-xl transition-colors duration-200 uppercase tracking-wide text-sm">
          Заказать
        </button>
      </div>
    </div>
  </div>
);

export default function Cakes() {
  const cakesData = [
    {
      title: "Кремовый замок",
      description: "Нежный крем любого цвета на выбор, вафельная основа",
      price: "150",
      image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=500&auto=format&fit=crop"
    },
    {
      title: "Малиновый рай",
      description: "Воздушный крем, темная основа и ягода малины",
      price: "150",
      image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=500&auto=format&fit=crop"
    },
    {
      title: "Фейерверк",
      description: "Разноцветные крем, с бисквитной основой",
      price: "150",
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=500&auto=format&fit=crop"
    }
  ];

  return (
    <section className="bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium text-center text-gray-800 mb-16">
          Для любых событий и дорогих вам людей
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {cakesData.map((item, index) => (
            <CakeCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}