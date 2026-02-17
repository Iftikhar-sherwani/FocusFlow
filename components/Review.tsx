import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { generateDailyReview } from '../services/geminiService';
import CircularButton from './CircularButton';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ReviewProps {
  tasks: Task[];
  onFinishReview: () => void;
}

const Review: React.FC<ReviewProps> = ({ tasks, onFinishReview }) => {
  const [reviewText, setReviewText] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchReview = async () => {
      const text = await generateDailyReview(tasks);
      if (isMounted) {
        setReviewText(text);
        setLoading(false);
      }
    };

    fetchReview();
    return () => { isMounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto pb-24 pt-4">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-t-4 border-orange-500 min-h-[60vh] flex flex-col">
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                    <Sparkles size={24} />
                </div>
                <h2 className="text-2xl font-bold text-stone-800">Daily Insight</h2>
            </div>

            <div className="flex-1">
                {loading ? (
                    <div className="space-y-4 animate-pulse">
                        <div className="h-4 bg-stone-100 rounded-full w-3/4"></div>
                        <div className="h-4 bg-stone-100 rounded-full w-full"></div>
                        <div className="h-4 bg-stone-100 rounded-full w-5/6"></div>
                        <div className="h-4 bg-stone-100 rounded-full w-full mt-6"></div>
                    </div>
                ) : (
                    <div className="prose prose-stone text-lg text-stone-600 leading-relaxed">
                        <p>{reviewText}</p>
                    </div>
                )}
            </div>

            <div className="mt-8 flex justify-end">
                <CircularButton 
                    label="Back to Focus"
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight size={20} />}
                    onClick={onFinishReview}
                />
            </div>
        </div>
    </div>
  );
};

export default Review;
