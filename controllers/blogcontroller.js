const openai = require("../config/openai");
const { YoutubeTranscript } = require("youtube-transcript");

const generateBlog = async (req, res) => {
  try {
    const { youtubeUrl } = req.body;

    if (!youtubeUrl) {
      return res.status(400).json({ success: false, message: "YouTube URL required" });
    }

    // 🔹 Step 1: Get transcript
    const transcriptText = await getTranscript(youtubeUrl);

    // 🔹 Step 2: Generate blog content from transcript
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Write an SEO-optimized blog post with proper headings and subheadings based on this transcript:\n\n${transcriptText}`,
        },
      ],
    });

    const blogContent = response.choices[0].message.content;

    // 🔹 Step 3: Generate unique image
    const imageResponse = await openai.images.generate({
      model: "gpt-image-1",
      prompt: `Generate a unique featured image for a blog about this YouTube video: ${youtubeUrl}`,
      size: "1024x1024",
    });

    const blogImage = imageResponse.data[0].url;

    res.status(200).json({
      success: true,
      content: blogContent,
      image: blogImage,
    });
  } catch (error) {
    console.error("Error generating blog:", error);
    res.status(500).json({ success: false, message: "Failed to generate blog", error: error.message });
  }
};

// helper function
const getTranscript = async (youtubeUrl) => {
  const videoId = youtubeUrl.split("v=")[1].split("&")[0];
  const transcript = await YoutubeTranscript.fetchTranscript(videoId);
  return transcript.map(item => item.text).join(" ");
};

module.exports = { generateBlog };
