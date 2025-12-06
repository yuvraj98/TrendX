const asyncHandler = require('express-async-handler');

// @desc    Get dashboard stats
// @route   GET /api/insights/stats
// @access  Private
const getDashboardStats = asyncHandler(async (req, res) => {
    // Mock Data
    res.json({
        totalUsers: 1523,
        activeTrends: 45,
        revenue: 52000,
        engagementRate: 15.8,
        recentActivities: [
            { id: 1, text: "New trend '#SummerVibes' detected" },
            { id: 2, text: "User engagement up by 5%" },
        ]
    });
});

module.exports = { getDashboardStats };
