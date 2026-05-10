import './Categories.css'

const Categories = () => {
  return (
    <section className="categories">
      <div className="category-card">
        <h2>Gaming</h2>
        <img src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800&auto=format&fit=crop" />
      </div>

      <div className="category-card">
        <h2>Fashion</h2>
        <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop" />
      </div>

      <div className="category-card">
        <h2>Home</h2>
        <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop" />
      </div>

      <div className="category-card">
        <h2>Electronics</h2>
        <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop" />
      </div>
    </section>
  )
}

export default Categories