import { MenuItem } from "./MenuItem";

export const Menu = () => {
  const handleOrder = (orderName, orderPrice) => {
    alert(`You ordered ${orderName} costing about ${orderPrice}`);
  };
  return (
    <div>
      <h2>My Menu</h2>
      <MenuItem name="Chocolate" price="100" onOrder={handleOrder} />
      <MenuItem name="Coke" price="30" onOrder={handleOrder} />
      <MenuItem name="Burger" price="55" onOrder={handleOrder} />
    </div>
  );
};
