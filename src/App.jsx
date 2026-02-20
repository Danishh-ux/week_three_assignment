import "./App.css";

function ColorList() {
  const colors = ["red", "orange", "blue"];

  return (
    <div className="center-text">
      {colors.map((color, index) => (
        <h2 key={index} style={{ color }}>
          {color}
        </h2>
      ))}
    </div>
  );
}

export default ColorList;