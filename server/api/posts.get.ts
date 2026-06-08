export default defineEventHandler(async (event) => {
  try {
    const db = getDb();
    
    // Fetch all posts ordered by timestamp descending
    const posts = db.prepare('SELECT id, sender_name, message, timestamp FROM posts ORDER BY timestamp DESC').all() as {
      id: number;
      sender_name: string;
      message: string;
      timestamp: string;
    }[];
    
    // Dynamically identify flagged bad words for each post
    const enhancedPosts = posts.map(post => {
      const { flaggedWords, isFlagged } = analyzeMessage(post.message);
      return {
        id: post.id,
        sender_name: post.sender_name,
        message: post.message,
        timestamp: post.timestamp,
        flaggedWords,
        isFlagged
      };
    });
    
    return enhancedPosts;
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: `Database error: ${error.message}`
    });
  }
});
