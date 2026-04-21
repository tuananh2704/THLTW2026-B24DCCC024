import { Card, Tag } from "antd";
import { history } from "umi";
import { Post } from "../types";

const PostCard = ({ post, onTagClick }: any) => {
  return (
    <Card
      hoverable
      onClick={() => history.push(`/th07/${post.id}`)}
      cover={
        <img
          src={post.thumbnail}
          alt={post.title}
          style={{ height: 180, objectFit: "cover" }}
        />
      }
    >
      <h3>{post.title}</h3>
      <p>{post.summary}</p>

      <p style={{ fontSize: 12, color: "#999" }}>
        {post.author} • {post.date}
      </p>

      {post.tags.map((tag: string) => (
        <Tag
          key={tag}
          onClick={(e) => {
            e.stopPropagation();
            onTagClick(tag);
          }}
        >
          {tag}
        </Tag>
      ))}
    </Card>
  );
};

export default PostCard;