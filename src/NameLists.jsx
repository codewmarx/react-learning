export const NameLists = () => {
  const names = ["Mark", "Marky", "Marko", "Mark"];

  const nameList = names.map((name, index) => <h2 key={index}>{name}</h2>);

  return <div>{nameList}</div>;
};
