// FILE: backend/index.js
  'YOUR_SUPABASE_ANON_KEY'
);

app.post('/register', async (req, res) => {
  const { email, password, username } = req.body;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) return res.status(400).json({ error });

  await supabase.from('profiles').insert([
    { id: data.user.id, username }
  ]);

  res.json({ user: data.user });
});

app.post('/upload-clothing', async (req, res) => {
  const { userId, clothingName, clothingType, color } = req.body;

  const { data, error } = await supabase.from('clothes').insert([
    { user_id: userId, name: clothingName, type: clothingType, color }
  ]);

  if (error) return res.status(400).json({ error });

  res.json({ data });
});

app.get('/generate-outfit/:userId/:scenario', async (req, res) => {
  const { userId, scenario } = req.params;

  const { data: clothes, error } = await supabase
    .from('clothes')
    .select('*')
    .eq('user_id', userId);

  if (error || !clothes.length)
    return res.status(400).json({ error: 'No clothes found' });

  const top = clothes.filter(c => c.type === 'top');
  const bottom = clothes.filter(c => c.type === 'bottom');
  const shoes = clothes.filter(c => c.type === 'shoes');

  const outfit = {
    top: top[Math.floor(Math.random() * top.length)] || null,
    bottom: bottom[Math.floor(Math.random() * bottom.length)] || null,
    shoes: shoes[Math.floor(Math.random() * shoes.length)] || null,
    scenario
  };

  res.json({ outfit });
});

app.listen(5000, () => {
  console.log('Backend running on http://localhost:5000');
});
