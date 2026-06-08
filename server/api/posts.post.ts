export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { sender_name, message } = body || {};
    
    // Server-side validation
    if (!sender_name || typeof sender_name !== 'string' || !sender_name.trim()) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Sender name is required and cannot be empty.'
      });
    }
    
    if (!message || typeof message !== 'string' || !message.trim()) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Message is required and cannot be empty.'
      });
    }
    
    const db = getDb();
    
    // Insert post. Use datetime('now') to store the timestamp
    const stmt = db.prepare('INSERT INTO posts (sender_name, message, timestamp) VALUES (?, ?, datetime(\'now\'))');
    const info = stmt.run(sender_name.trim(), message.trim());
    
    // Fetch the inserted post
    const newPost = db.prepare('SELECT id, sender_name, message, timestamp FROM posts WHERE id = ?').get(info.lastInsertRowid) as {
      id: number;
      sender_name: string;
      message: string;
      timestamp: string;
    };
    
    const { flaggedWords, isFlagged } = analyzeMessage(newPost.message);
    
    return {
      id: newPost.id,
      sender_name: newPost.sender_name,
      message: newPost.message,
      timestamp: newPost.timestamp,
      flaggedWords,
      isFlagged
    };
  } catch (error: any) {
    if (error.statusCode) {
      throw error;
    }
    throw createError({
      statusCode: 500,
      statusMessage: `Database error: ${error.message}`
    });
  }
});
