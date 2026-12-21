# পথের পাঁচালী — শিক্ষার্থী সহায়িকা

তিন খণ্ডের সহজ পাঠ ও ১৩০টি পরীক্ষাভিত্তিক প্রশ্নোত্তর। `index.html` থেকে প্রতিটি পাতায় যাওয়া যায়।

## Cloudflare Pages

এই repository Cloudflare Pages-এর Git integration দিয়ে deploy করার জন্য তৈরি। Cloudflare dashboard-এ repository যুক্ত করে সেটিংস দিন:

- **Framework preset:** None
- **Build command:** `npm run build`
- **Build output directory:** `dist`

`npm run build` চালালে `dist/` তৈরি হয়। সেখানে শুধু সূচিপাতা, চারটি HTML পাঠ এবং `_headers` থাকে—OCR-এর উৎস `.txt` ফাইল deploy হয় না। একই সেটিংস Wrangler-এর `wrangler.toml`-এও রয়েছে।
