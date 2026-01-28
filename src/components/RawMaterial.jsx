// // import React, { useState } from "react";
// // import "../styles/RawMaterial.css";

// // function RawMaterial() {
// //   const [materials, setMaterials] = useState([]);
// //   const [name, setName] = useState("");
// //   const [category, setCategory] = useState("");
// //   const [purchaseUnit, setPurchaseUnit] = useState("");
// //   const [consumptionUnit, setConsumptionUnit] = useState("");
// //   const [stock, setStock] = useState("");
// //   const [editIndex, setEditIndex] = useState(null);

// //   const units = [
// //     "Gram (g)",
// //     "Kilogram (kg)",
// //     "Milligram (mg)",
// //     "Piece",
// //     "Liter (L)",
// //     "Milliliter (mL)",
// //     "Dish",
// //     "Tin",
// //     "Box",
// //     "Bulk",
// //     "Bag",
// //     "Qty",
// //     "Can",
// //     "Bun",
// //     "Pkts"
   
// //   ];

// //   const saveMaterial = () => {
// //     if (!name || !category || !purchaseUnit || !consumptionUnit || !stock) {
// //       alert("All fields required");
// //       return;
// //     }

// //     const material = {
// //       name,
// //       category,
// //       purchaseUnit,
// //       consumptionUnit,
// //       stock,
// //     };

// //     if (editIndex === null) {
// //       setMaterials([...materials, material]);
// //     } else {
// //       const updated = [...materials];
// //       updated[editIndex] = material;
// //       setMaterials(updated);
// //       setEditIndex(null);
// //     }

// //     clearForm();
// //   };

// //   const editMaterial = (index) => {
// //     const m = materials[index];
// //     setName(m.name);
// //     setCategory(m.category);
// //     setPurchaseUnit(m.purchaseUnit);
// //     setConsumptionUnit(m.consumptionUnit);
// //     setStock(m.stock);
// //     setEditIndex(index);
// //   };

// //   const deleteMaterial = (index) => {
// //     if (!window.confirm("Delete this raw material?")) return;
// //     setMaterials(materials.filter((_, i) => i !== index));
// //   };

// //   const clearForm = () => {
// //     setName("");
// //     setCategory("");
// //     setPurchaseUnit("");
// //     setConsumptionUnit("");
// //     setStock("");
// //   };

// //   return (
// //     <div className="container">
// //       <h2>Raw Material Master</h2>

// //       {/* FORM */}
// //       <div className="form-group">
// //         <input
// //           placeholder="Raw Material Name"
// //           value={name}
// //           onChange={(e) => setName(e.target.value)}
// //         />

// //         <input
// //           placeholder="Category"
// //           value={category}
// //           onChange={(e) => setCategory(e.target.value)}
// //         />

// //         {/* Purchase Unit Dropdown */}
// //         <select
// //           value={purchaseUnit}
// //           onChange={(e) => setPurchaseUnit(e.target.value)}

// //           className="op1"
// //         >
// //           <option value="">Select Purchase Unit</option>
// //           {units.map((u, i) => (
// //             <option key={i} value={u}>
// //               {u}
// //             </option>
// //           ))}
// //         </select>

// //         {/* Consumption Unit Dropdown */}
// //         <select
// //           value={consumptionUnit}
// //           onChange={(e) => setConsumptionUnit(e.target.value)}

// //           className="op1  "
// //         >
// //           <option value="">Select Consumption Unit</option>
// //           {units.map((u, i) => (
// //             <option key={i} value={u}>
// //               {u}
// //             </option>
// //           ))}
// //         </select>

// //         {/* <input
// //           type="number"
// //           placeholder="Add Quantity"
// //           value={stock}
// //           onChange={(e) => setStock(e.target.value)}
// //         /> */}
// //       </div>

// //       <button onClick={saveMaterial}>
// //         {editIndex === null ? "Add Raw Material" : "Update Raw Material"}
// //       </button>

// //       {/* TABLE */}
// //       <table>
// //         <thead>
// //           <tr>
// //             <th>Name</th>
// //             <th>Category</th>
// //             <th>Purchase Unit</th>
// //             <th>Consumption Unit</th>
// //             <th>Stock</th>
// //             <th>Action</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {materials.map((m, index) => (
// //             <tr key={index}>
// //               <td>{m.name}</td>
// //               <td>{m.category}</td>
// //               <td>{m.purchaseUnit}</td>
// //               <td>{m.consumptionUnit}</td>
// //               <td>{m.stock}</td>
// //               <td>
// //                 <button
// //                   className="action-btn edit-btn"
// //                   onClick={() => editMaterial(index)}
// //                 >
// //                   Edit
// //                 </button>
// //                 <button
// //                   className="action-btn delete-btn"
// //                   onClick={() => deleteMaterial(index)}
// //                 >
// //                   Delete
// //                 </button>
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }

// // export default RawMaterial;









import React, { useState } from "react";
import "../styles/RawMaterial.css";

/* ---------- Reusable Custom Dropdown ---------- */
const CustomDropdown = ({ label, options, value, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="custom-dropdown">
      <div
        className="dropdown-header"
        onClick={() => setOpen(!open)}
      >
        {value || label}
        <span className="arrow">{open ? "▲" : "▼"}</span>
      </div>

      {open && (
        <div className="dropdown-list">
          {options.map((opt, i) => (
            <div
              key={i}
              className="dropdown-item"
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Main Component ---------- */
function RawMaterial() {
  const [materials, setMaterials] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [purchaseUnit, setPurchaseUnit] = useState("");
  const [consumptionUnit, setConsumptionUnit] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const units = [
    "Kilogram (kg)",
    "Gram (g)",
    "Liter (L)",
    "Milliliter (mL)",
    "Piece",
    "Box",
    "Bag",
    "Tin"
  ];

  const categories = [
    "Grocery",
    "Sweets",
    "DryFruit",
    "Dairy Product"
  ];

  const clearForm = () => {
    setName("");
    setCategory("");
    setPurchaseUnit("");
    setConsumptionUnit("");
    setEditIndex(null);
  };

  const saveMaterial = () => {
    if (!name || !category || !purchaseUnit || !consumptionUnit) {
      alert("Please fill all fields");
      return;
    }

    const material = { name, category, purchaseUnit, consumptionUnit };

    if (editIndex === null) {
      setMaterials([...materials, material]);
    } else {
      const updated = [...materials];
      updated[editIndex] = material;
      setMaterials(updated);
    }

    clearForm();
  };

  const editMaterial = (index) => {
    const m = materials[index];
    setName(m.name);
    setCategory(m.category);
    setPurchaseUnit(m.purchaseUnit);
    setConsumptionUnit(m.consumptionUnit);
    setEditIndex(index);
  };

  const deleteMaterial = (index) => {
    if (window.confirm("Delete this raw material?")) {
      setMaterials(materials.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="container">
      <h2>Raw Material Master</h2>

      <div className="form-group">
        <input
          placeholder="Raw Material Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        {/* Purchase Unit */}
        <CustomDropdown
          label="Select Purchase Unit"
          options={units}
          value={purchaseUnit}
          onChange={setPurchaseUnit}
        />

        {/* Consumption Unit */}
        <CustomDropdown
          label="Select Consumption Unit"
          options={units}
          value={consumptionUnit}
          onChange={setConsumptionUnit}
        />
      </div>

      <button onClick={saveMaterial}>
        {editIndex === null ? "Add Raw Material" : "Update Raw Material"}
      </button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Purchase Unit</th>
            <th>Consumption Unit</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {materials.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No data found
              </td>
            </tr>
          ) : (
            materials.map((m, index) => (
              <tr key={index}>
                <td>{m.name}</td>
                <td>{m.category}</td>
                <td>{m.purchaseUnit}</td>
                <td>{m.consumptionUnit}</td>
                <td>
                  <button onClick={() => editMaterial(index)}>Edit</button>
                  <button onClick={() => deleteMaterial(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RawMaterial;
