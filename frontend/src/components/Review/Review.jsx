import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import "./Review.css";

const Review = ({ foodId }) => {

    const { url, token } = useContext(StoreContext);

    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);

    const fetchReviews = async () => {

        try {

            const response = await axios.get(
                `${url}/api/review/${foodId}`
            );

            if (response.data.success) {

                setReviews(response.data.reviews);
                setAverageRating(response.data.averageRating);
                setTotalReviews(response.data.totalReviews);

            }

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        if (foodId) {
            fetchReviews();
        }

    }, [foodId]);

    const submitReview = async () => {

        if (!token) {
            alert("Please login first.");
            return;
        }

        try {

            const response = await axios.post(
                `${url}/api/review/add`,
                {
                    foodId,
                    rating,
                    comment,
                },
                {
                    headers: {
                        token,
                    },
                }
            );

            if (response.data.success) {

                setComment("");
                setRating(5);

                fetchReviews();

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="review">

            <h2>
                Reviews ⭐ {averageRating} ({totalReviews})
            </h2>

            <div className="review-form">

                <select
                    value={rating}
                    onChange={(e) =>
                        setRating(Number(e.target.value))
                    }
                >
                    <option value={5}>⭐⭐⭐⭐⭐</option>
                    <option value={4}>⭐⭐⭐⭐</option>
                    <option value={3}>⭐⭐⭐</option>
                    <option value={2}>⭐⭐</option>
                    <option value={1}>⭐</option>
                </select>

                <textarea
                    rows="4"
                    placeholder="Write your review..."
                    value={comment}
                    onChange={(e) =>
                        setComment(e.target.value)
                    }
                />

                <button onClick={submitReview}>
                    Submit Review
                </button>

            </div>

            <div className="review-list">

                {reviews.map((review) => (

                    <div
                        key={review._id}
                        className="review-card"
                    >

                        <h4>{review.userName}</h4>

                        <p>{"⭐".repeat(review.rating)}</p>

                        <p>{review.comment}</p>

                        <small>
                            {new Date(
                                review.createdAt
                            ).toLocaleDateString()}
                        </small>

                    </div>

                ))}

            </div>

        </div>

    );

};

export default Review;