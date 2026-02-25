// FILE: frontend/src/App.jsx

    setUserId(res.data.user.id);
  };

  const uploadClothing = async (name, type, color) => {
    await axios.post(`${API}/upload-clothing`, {
      userId,
      clothingName: name,
      clothingType: type,
      color
    });
  };

  const generateOutfit = async () => {
    const res = await axios.get(
      `${API}/generate-outfit/${userId}/${scenario}`
    );

    setOutfit(res.data.outfit);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Vibe Closet</h1>

      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
      <button onClick={register}>Register</button>

      <hr />

      <button onClick={()=>uploadClothing('پیراهن آبی','top','blue')}>Add Top</button>
      <button onClick={()=>uploadClothing('شلوار مشکی','bottom','black')}>Add Bottom</button>
      <button onClick={()=>uploadClothing('کفش سفید','shoes','white')}>Add Shoes</button>

      <hr />

      <select value={scenario} onChange={e=>setScenario(e.target.value)}>
        <option>قرار کاری</option>
        <option>قرار دوستانه</option>
      </select>
      <button onClick={generateOutfit}>Generate</button>

      {outfit && (
        <div>
          <h3>Outfit:</h3>
          <p>Top: {outfit.top?.name}</p>
          <p>Bottom: {outfit.bottom?.name}</p>
          <p>Shoes: {outfit.shoes?.name}</p>
        </div>
      )}
    </div>
  );
}

export default App;
