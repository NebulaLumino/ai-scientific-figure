import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) { _clientPromise = (async () => { const { default: OpenAI } = await import('openai'); return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' }); })(); }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { figure_type, raw_data_description, experimental_context } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: `You are an expert in scientific data visualization and scientific communication. Design a publication-quality figure plan for the following data.

Figure Type: ${figure_type}
Raw Data Description: ${raw_data_description}
Experimental Context: ${experimental_context}

Provide:
1. Recommended visualization type and rationale
2. Suggested software/tools (R ggplot2, Python matplotlib/seaborn, Prism, Illustrator, BioRender)
3. Step-by-step construction instructions with specific parameter settings
4. Color palette recommendation (colorblind-safe, journal-appropriate)
5. Axis labeling, tick marks, and scale recommendations
6. Statistical elements to include (error bars, significance brackets, n= values)
7. Layout for multi-panel figures (A/B/C/D arrangement, scale bar placement)
8. Typography and annotation guidelines (font size, weight, legend placement)
9. Common mistakes to avoid for this figure type
10. Example code snippet (R or Python) for generating the base figure

Follow journal guidelines (Nature, Science, Cell, PNAS graphics policies).` }] });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) { return NextResponse.json({ error: err.message }, { status: 500 }); }
}