import { Row, Col, Input, Pagination, Tag } from "antd";
import { useState, useEffect } from "react";
import { useLocation } from "umi";
import { posts } from "./data";
import { useDebounce } from "./hooks/useDebounce";
import PostCard from "./components/PostCard";

const TH07 = (props: any) => {
  const location = useLocation();

  
  if (location.pathname !== "/th07") {
    return <div style={{ padding: 20 }}>{props.children}</div>;
  }

  const [keyword, setKeyword] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const debouncedKeyword = useDebounce(keyword, 300);
  const pageSize = 9;

  useEffect(() => {
    setPage(1);
  }, [debouncedKeyword, selectedTag]);

  const filteredPosts = posts.filter((p) => {
    const matchKeyword = p.title
      .toLowerCase()
      .includes(debouncedKeyword.toLowerCase());

    const matchTag = selectedTag
      ? p.tags.includes(selectedTag)
      : true;

    return matchKeyword && matchTag;
  });

  const currentPosts = filteredPosts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Trang chủ Blog</h2>

      <Input
        placeholder="Tìm bài viết..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={{ width: 300, marginBottom: 20 }}
      />

      {selectedTag && (
        <div style={{ marginBottom: 20 }}>
          <span>Lọc theo: </span>
          <Tag closable onClose={() => setSelectedTag(null)}>
            {selectedTag}
          </Tag>
        </div>
      )}

      <Row gutter={[16, 16]}>
        {currentPosts.length > 0 ? (
          currentPosts.map((post) => (
            <Col xs={24} sm={12} lg={8} key={post.id}>
              <PostCard
                post={post}
                onTagClick={(tag) => setSelectedTag(tag)}
              />
            </Col>
          ))
        ) : (
          <p>Không tìm thấy bài viết</p>
        )}
      </Row>

      <Pagination
        current={page}
        pageSize={pageSize}
        total={filteredPosts.length}
        onChange={(p) => setPage(p)}
        style={{ marginTop: 20 }}
      />
    </div>
  );
};

export default TH07;