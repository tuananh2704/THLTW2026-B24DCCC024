import { useParams, useHistory } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { posts } from "./data";
import { Button, Tag, Row, Col, Card } from "antd";

const Detail = () => {
  const { id }: any = useParams();
  const history = useHistory();

  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <div>Không tìm thấy bài viết</div>;

  // tăng view
  post.views++;

  // bài liên quan
  const related = posts.filter(
    (p) =>
      p.id !== post.id &&
      p.tags.some((t) => post.tags.includes(t))
  );

  return (
    <div>
      {/* BACK */}
      <Button onClick={() => history.push("/th07")} style={{ marginBottom: 20 }}>
        ← Quay lại
      </Button>

      {/* TITLE */}
      <h1>{post.title}</h1>

      {/* META */}
      <p>
        {post.author} • {post.date} • 👁 {post.views}
      </p>

      {/* TAG */}
      <div style={{ marginBottom: 20 }}>
        {post.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      {/* IMAGE */}
      <img
        src={post.thumbnail}
        alt=""
        style={{ width: "100%", maxWidth: 500 }}
      />

      {/* MARKDOWN */}
      <div style={{ marginTop: 20 }}>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      {/* RELATED */}
      <div style={{ marginTop: 40 }}>
        <h3>Bài viết liên quan</h3>

        <Row gutter={[16, 16]}>
          {related.slice(0, 3).map((p) => (
            <Col span={8} key={p.id}>
              <Card
                hoverable
                onClick={() => history.push(`/th07/${p.id}`)}
              >
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Detail;