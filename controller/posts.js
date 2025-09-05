import Post from '../model/Post.js';
import Comment from '../model/Comment.js';

const createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    const post = await Post.create({ title, content, author: req.user });

    res
      .status(201)
      .json({ data: post, error: false, message: 'Post created successfully' });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

const allPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate('author', 'name')
      .populate({
        path: 'comments',
        populate: { path: 'commenter', select: 'name' },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      data: posts,
      error: false,
      message: 'Posts fetched successfully',
    });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

const topAuthors = async (req, res, next) => {
  try {
    const authors = await Post.aggregate([
      {
        $group: {
          _id: '$author',
          postCount: { $sum: 1 },
        },
      },
      { $sort: { postCount: -1 } },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'authorDetails',
        },
      },
      { $unwind: '$authorDetails' },
      {
        $project: {
          _id: 0,
          author: '$authorDetails.name',
          postCount: 1,
        },
      },
    ]);

    res.status(200).json({
      data: authors,
      error: false,
      message: 'Top authors fetched successfully',
    });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

const topPosts = async (req, res, next) => {
  try {
    const posts = await Post.aggregate([
      { $project: { title: 1, commentCount: { $size: '$comments' } } },
      { $sort: { commentCount: -1 } },
      { $limit: 5 },
    ]);

    res.status(200).json({
      data: posts,
      error: false,
      message: 'Top posts fetched successfully',
    });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

const weeklyPosts = async (req, res, next) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const posts = await Post.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dayOfWeek: '$createdAt' },
          posts: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const dayMap = {
      1: 'Sun',
      2: 'Mon',
      3: 'Tue',
      4: 'Wed',
      5: 'Thu',
      6: 'Fri',
      7: 'Sat',
    };

    const formatted = posts.map((item) => ({
      day: dayMap[item._id],
      posts: item.posts,
    }));

    res.status(200).json({
      data: formatted,
      error: false,
      message: 'Weekly posts fetched successfully',
    });
  } catch (err) {
    err.statusCode = 400;
    next(err);
  }
};

export { createPost, topPosts, weeklyPosts, allPosts, topAuthors };
