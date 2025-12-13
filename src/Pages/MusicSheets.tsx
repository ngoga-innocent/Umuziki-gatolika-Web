import { useState, useEffect, useContext } from "react";
import {
  Col,
  Row,
  Spinner,
  Pagination,
  Form,
  InputGroup,
  Button,
} from "react-bootstrap";
import {
  useGetSongsCategoryQuery,
  useGetSongCategoryByIdQuery,
  useGetSearchSongsQuery,
} from "../services/api";
import SideBar from "../components/MusicSheetComponents/SideBar";
import { AppContext } from "../utils/AppContext";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";

export default function MusicSheets() {
  const navigate = useNavigate();
  const { theme } = useContext(AppContext) || { theme: "light" };

  const { isLoading, data: songCategories } = useGetSongsCategoryQuery();

  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 992);
  const [showSongsView, setShowSongsView] = useState(false);

  /* ---------------- Effects ---------------- */

  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth < 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  /* ---------------- Data ---------------- */

  const {
    data: categoryCopies,
    isLoading: copiesLoading,
    isFetching: copiesFetching,
  } = useGetSongCategoryByIdQuery(
    { id: selectedCategory?.id!, page: currentPage },
    { skip: !selectedCategory }
  );

  const { data: searchedSongs, isLoading: searchLoading } =
    useGetSearchSongsQuery(
      { query: debouncedSearch },
      { skip: debouncedSearch.length < 3 }
    );

  /* ---------------- Handlers ---------------- */

  const handleClickCategory = (item: any) => {
    setSelectedCategory(item);
    setCurrentPage(1);
    if (isMobileView) setShowSongsView(true);
  };

  const handleBackToCategories = () => {
    setShowSongsView(false);
    setSelectedCategory(null);
    setSearchTerm("");
  };

  const handleOpenPdf = (song: any) => {
    if (song.document) {
      window.open(song.document, "_blank", "noopener,noreferrer");
    } else {
      alert("PDF not available for this song.");
    }
  };

  const handleRequestAudio = (song: any, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate("/request_audio", {
      state: {
        songName: song.name,
        composer: song.composer,
      },
    });
  };

  /* ---------------- Derived ---------------- */

  const hasSearchResults =
    searchedSongs?.songs && searchedSongs.songs.length > 0;

  const songsToDisplay = hasSearchResults
    ? searchedSongs!.songs
    : categoryCopies?.songs || [];

  const isDataLoading = copiesLoading || copiesFetching || searchLoading;

  const songsPerPage = 50;
  const totalPages = Math.ceil(
    (selectedCategory?.song_count || 0) / songsPerPage
  );

  /* ---------------- Render ---------------- */

  return (
    <>
      <Helmet>
        <title>Music Sheets - Umuziki Gatolika</title>
        <meta
          name="description"
          content="Discover Catholic music sheets and request audio recordings from Umuziki Gatolika."
        />
        <link
          rel="canonical"
          href="https://umuzikigatolika.com/music-sheets"
        />
      </Helmet>

      <Row
        className="m-0"
        style={{
          background: theme === "dark" ? "#121212" : "#f8f9fa",
          color: theme === "dark" ? "#fff" : "#121212",
          minHeight: "100dvh",
        }}
      >
        {/* Sidebar */}
        {(!isMobileView || !showSongsView) && (
          <Col xs={12} lg={3} className="p-2">
            <SideBar
              category={songCategories}
              isLoading={isLoading}
              onClickCategory={handleClickCategory}
            />
          </Col>
        )}

        {/* Main Content */}
        {(!isMobileView || showSongsView) && (
          <Col xs={12} lg={9} className="p-3">
            {/* Back button (mobile) */}
            {isMobileView && showSongsView && (
              <Button
                variant={theme === "dark" ? "secondary" : "outline-secondary"}
                className="mb-3"
                onClick={handleBackToCategories}
              >
                ← Back to Categories
              </Button>
            )}

            {/* Search */}
            <InputGroup className="mb-3 shadow-sm rounded-3">
              <Form.Control
                placeholder="Search songs by title or composer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="outline-none"
              />
            </InputGroup>

            {/* Loading */}
            {isDataLoading ? (
              <div className="text-center py-5">
                <Spinner animation="border" />
                <p className="mt-2">Loading songs…</p>
              </div>
            ) : songsToDisplay.length > 0 ? (
              <>
                {/* Category title */}
                {selectedCategory && (
                  <h5 className="fw-bold mb-3">
                    {
                      songCategories?.categories?.find(
                        (cat: any) => cat.id === selectedCategory?.id
                      )?.name
                    }
                  </h5>
                )}

                {/* Songs */}
                <div
                  className="row g-2 custom-scrollbar"
                  style={{
                    maxHeight: "calc(100dvh - 260px)",
                    overflowY: "auto",
                  }}
                >
                  {songsToDisplay.map((song: any) => (
                    <div key={song.id} className="col-12 col-md-6">
                      <div
                        className="song-card p-3 border rounded-3 shadow-sm d-flex justify-content-between align-items-center"
                        style={{
                          background: theme === "dark" ? "#1e1e1e" : "#fff",
                          cursor: "pointer",
                        }}
                        onClick={() => handleOpenPdf(song)}
                      >
                        <div>
                          <p className="fw-semibold mb-0">{song.name}</p>
                          <small className="text-muted">
                            by {song.composer}
                          </small>
                        </div>

                        <Button
                          size="sm"
                          variant="outline-warning"
                          onClick={(e) => handleRequestAudio(song, e)}
                        >
                          🎤 Request Audio
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && !debouncedSearch && (
                  <div className="d-flex justify-content-center mt-3">
                    <Pagination>
                      <Pagination.Prev
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => p - 1)}
                      />
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <Pagination.Item
                          key={i}
                          active={i + 1 === currentPage}
                          onClick={() => setCurrentPage(i + 1)}
                        >
                          {i + 1}
                        </Pagination.Item>
                      ))}
                      <Pagination.Next
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                      />
                    </Pagination>
                  </div>
                )}
              </>
            ) : (
              <div className="text-muted text-center py-4">
                {selectedCategory
                  ? "No songs found in this category."
                  : "Select a category to view songs."}
              </div>
            )}
          </Col>
        )}
      </Row>
    </>
  );
}
