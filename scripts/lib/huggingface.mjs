/** All-time downloads summed over every public model an author has on Hugging Face. */
export async function fetchModelDownloads(author) {
  const res = await fetch(`https://huggingface.co/api/models?author=${author}&expand[]=downloadsAllTime`);
  if (!res.ok) throw new Error(`Hugging Face request failed (${res.status})`);
  const models = await res.json();
  if (!models.length) throw new Error(`No Hugging Face models found for ${author}`);
  return models.reduce((sum, m) => sum + (m.downloadsAllTime || 0), 0);
}
