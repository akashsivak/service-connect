function CategoryItem({ item }) {
  return (
    <div className="category-item">
      <div
        className="icon-wrapper"
        style={{ backgroundColor: item.bg }}
      >
        <span className="icon">{item.icon}</span>
      </div>
      <p>{item.name}</p>
    </div>
  );
}

export default CategoryItem;
