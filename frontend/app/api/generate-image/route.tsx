import Replicate, { FileOutput } from "replicate";
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  const formData = await req.formData();
  const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN,
  });

  const input = {
    prompt: formData.get('prompt'),
    image_input: [formData.get('grid-image')],
    aspect_ratio: "match_input_image",
    output_format: "jpg"
  };

  try {
    const output = await replicate.run("google/nano-banana", { input }) as FileOutput;
    const { data, error } = await supabase.storage.from('generated-images').upload(
      `image_${Date.now()}.jpg`,
      output,
      { contentType: 'image/jpeg' }
    );
    if (data) {

      const filePath = await supabase.storage.from('generated-images').createSignedUrl(data.path,(3600 * 24 * 31 * 12));
      return Response.json({
        url: filePath.data?.signedUrl,
        fileId: data.id,
      });
    }

    if (error) {
      throw new Error(error.message);
    }
  }
  catch (err) {
    if (err instanceof Error) {
      return Response.json({ url: "", error: err.message }, { status: 500 })
    }
    return Response.json({ url: "", error: JSON.stringify(err) }, { status: 500 })
  }
}