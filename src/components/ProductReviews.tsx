import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star } from "lucide-react";

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

const ProductReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      userId: "user1",
      userName: "Priya S.",
      rating: 5,
      comment: "Absolutely fresh and delicious! The sunflower microgreens are my daily essential for salads.",
      date: "2023-10-15"
    },
    {
      id: "2",
      userId: "user2",
      userName: "Raj K.",
      rating: 4,
      comment: "Great quality and fast delivery. Will definitely order again.",
      date: "2023-10-10"
    },
    {
      id: "3",
      userId: "user3",
      userName: "Anita M.",
      rating: 5,
      comment: "Best microgreens in Chennai! Fresh and packed with nutrients.",
      date: "2023-10-05"
    }
  ]);
  
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }
    
    const newReview: Review = {
      id: `${reviews.length + 1}`,
      userId: "currentUser",
      userName: "You",
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };
    
    setReviews([newReview, ...reviews]);
    setRating(0);
    setComment("");
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-6">Customer Reviews</h3>
        
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b pb-6 last:border-b-0 dark:border-muted">
              <div className="flex justify-between mb-2">
                <h4 className="font-semibold">{review.userName}</h4>
                <span className="text-sm text-muted-foreground">{review.date}</span>
              </div>
              
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating 
                        ? "fill-yellow-400 text-yellow-400" 
                        : "text-gray-300 dark:text-gray-600"
                    }`}
                  />
                ))}
              </div>
              
              <p className="text-muted-foreground">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-muted rounded-lg p-6 dark:bg-muted/50">
        <h4 className="text-lg font-semibold mb-4">Write a Review</h4>
        
        <form onSubmit={handleSubmitReview} className="space-y-4">
          <div>
            <Label className="mb-2 block">Your Rating</Label>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i + 1)}
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`w-6 h-6 ${
                      i < (hoverRating || rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300 dark:text-gray-600"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <Label htmlFor="comment">Your Review</Label>
            <Textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this product..."
              rows={4}
              className="bg-background"
            />
          </div>
          
          <Button type="submit">Submit Review</Button>
        </form>
      </div>
    </div>
  );
};

export default ProductReviews;