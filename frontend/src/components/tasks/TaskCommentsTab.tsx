import React, { useState } from 'react';
import { Send, AtSign, Paperclip } from 'lucide-react';
import { Task, TaskComment } from '../../types/task';

interface TaskCommentsTabProps {
  task: Task;
  onUpdate: (task: Task) => void;
}

const TaskCommentsTab: React.FC<TaskCommentsTabProps> = ({ task, onUpdate }) => {
  const [newComment, setNewComment] = useState('');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: TaskComment = {
      id: Math.random().toString(36).substr(2, 9),
      taskId: task.id,
      author: task.assignee || task.createdBy,
      content: newComment,
      createdAt: new Date().toISOString(),
      mentions: extractMentions(newComment),
    };

    const updatedTask = {
      ...task,
      comments: [...task.comments, comment],
    };
    onUpdate(updatedTask);
    setNewComment('');
  };

  const extractMentions = (text: string): string[] => {
    const mentions = text.match(/@\w+/g);
    return mentions ? mentions.map(m => m.substring(1)) : [];
  };

  const renderCommentContent = (content: string) => {
    // Highlight @mentions
    const parts = content.split(/(@\w+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('@')) {
        return (
          <span key={index} className="text-blue-600 font-medium">
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="space-y-6">
      {/* Comment Input */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment... Use @ to mention someone"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            rows={3}
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
              title="Mention someone"
            >
              <AtSign size={18} />
            </button>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
              title="Attach file"
            >
              <Paperclip size={18} />
            </button>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!newComment.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} />
            <span>Send Comment</span>
          </button>
        </div>
      </form>

      {/* Comments List */}
      {task.comments.length > 0 ? (
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-700">
            Comments ({task.comments.length})
          </h3>
          <div className="space-y-4">
            {task.comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                {/* Avatar */}
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-medium flex-shrink-0">
                  {comment.author.name.charAt(0)}
                </div>

                {/* Comment Content */}
                <div className="flex-1 bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">
                        {comment.author.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {comment.author.role}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <div className="text-gray-700 whitespace-pre-wrap">
                    {renderCommentContent(comment.content)}
                  </div>
                  {comment.mentions && comment.mentions.length > 0 && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <AtSign size={12} />
                      <span>Mentioned: {comment.mentions.join(', ')}</span>
                    </div>
                  )}
                  {comment.attachments && comment.attachments.length > 0 && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <Paperclip size={12} />
                      <span>{comment.attachments.length} attachment(s)</span>
                    </div>
                  )}
                  {comment.updatedAt && (
                    <div className="mt-2 text-xs text-gray-400">
                      Edited
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Send className="w-8 h-8 text-gray-300" />
          </div>
          <p>No comments yet</p>
          <p className="text-sm mt-1">Start the conversation</p>
        </div>
      )}

      {/* Activity Feed Hint */}
      <div className="pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          💡 Tip: Use @name to notify team members about important updates
        </p>
      </div>
    </div>
  );
};

export default TaskCommentsTab;
