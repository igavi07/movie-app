import Card from "./Card";

const Cards = ({ data, title }) => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 mt-10 px-10 pb-10 gap-7">
      {data.map((card) => (
        <Card data={card} key={card.id} title={title} />
      ))}
    </div>
  );
};

export default Cards;
