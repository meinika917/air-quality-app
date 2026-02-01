import { supabase } from '../../lib/supabase';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, hobby } = req.body;

    // Lệnh lưu dữ liệu thẳng lên bảng 'nguoi_dung' trên Supabase
    const { data, error } = await supabase
      .from('nguoi_dung')
      .insert([{ name, hobby }]);

    if (error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(200).json({ success: true, data });
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}