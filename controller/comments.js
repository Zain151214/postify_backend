import Comment from '../model/Comment.js';
import Post from '../model/Post.js';

const addComment = async (req, res, next) => {
  try {
    const { text, postId } = req.body;

    const comment = await Comment.create({
      text,
      commenter: req.user,
      post: postId,
    });

    await Post.findByIdAndUpdate(postId, { $push: { comments: comment._id } });

    res
      .status(201)
      .json({
        data: comment,
        error: false,
        message: 'Comment added successfully',
      });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

export { addComment };
