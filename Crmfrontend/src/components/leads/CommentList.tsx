import React from 'react';
import { Comment } from '@/types/comment.types';
import { formatDate } from '@/lib/utils';
import { MessageSquare } from 'lucide-react';

interface CommentListProps {
  comments: Comment[];
}

export default function CommentList({ comments }: CommentListProps) {
  if (!comments || comments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-gray-500 rounded-lg border border-dashed border-gray-200 bg-slate-100">
        <MessageSquare className="h-6 w-6 text-gray-400 mb-2" />
        <p className="text-xs">No comments yet. Start the conversation below.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600/10 text-[10px] font-bold text-indigo-600">
                {comment.userName.charAt(0)}
              </div>
              <span className="text-xs font-semibold text-gray-700">{comment.userName}</span>
            </div>
            <span className="text-[10px] text-gray-500">{formatDate(comment.createdAt)}</span>
          </div>
          <p className="mt-2 text-sm text-gray-500 whitespace-pre-wrap">{comment.content}</p>
        </div>
      ))}
    </div>
  );
}
