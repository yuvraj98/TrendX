const asyncHandler = require('express-async-handler');

// @desc    Get all trends
// @route   GET /api/trends
// @access  Private
const getTrends = asyncHandler(async (req, res) => {
    // Mock Data
    const trends = [
        {
            id: 1,
            hashtag: "#NeonSummer",
            category: "Fashion",
            growth: "+145%",
            description: "Neon colors are making a comeback this summer season with bold pairings.",
            posts: "1.2M"
        },
        {
            id: 2,
            hashtag: "#EcoLiving",
            category: "Lifestyle",
            growth: "+89%",
            description: "Sustainable living tips and eco-friendly product swaps are trending high.",
            posts: "850k"
        },
        {
            id: 3,
            hashtag: "#RetroTech",
            category: "Tech",
            growth: "+210%",
            description: "Nostalgia for 90s and 2000s technology aesthetics is booming.",
            posts: "450k"
        },
        {
            id: 4,
            hashtag: "#AIArt",
            category: "Art",
            growth: "+300%",
            description: "Generative AI art tools are empowering creators to explore new styles.",
            posts: "2.1M"
        },
        {
            id: 5,
            hashtag: "#MicroLearning",
            category: "Education",
            growth: "+120%",
            description: "Short-form educational content is taking over social feeds.",
            posts: "900k"
        }
    ];

    res.json(trends);
});

module.exports = { getTrends };
