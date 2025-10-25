import { useState, useEffect, useContext } from "react";
import {
  Col,
  Row,
  Spinner,
  Pagination,
  Form,
  InputGroup,
  Modal,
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
// import PaymentOverlay from "../components/Payment";
// import { useNavigate } from "react-router-dom";
export default function MusicSheets() {
  const { theme } = useContext(AppContext) || { theme: "light" };
  const { isLoading, data: songCategories } = useGetSongsCategoryQuery();

  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  // To Be uncommented when payment is needed
  // const [showPayment, setShowPayment] = useState(false);
  // const navigate = useNavigate();
  // NEW: track screen size
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 992);
  const [showSongsView, setShowSongsView] = useState(false); // NEW

  // watch screen resize
  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth < 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Apply theme to body
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  // Debounce search
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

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

  const handleClickCategory = (item: any) => {
    setSelectedCategory(item);
    setCurrentPage(1);
    if (isMobileView) setShowSongsView(true); // switch view on mobile
  };

  const handleOpenPdf = (song: any) => {
    // To Be uncommented when payment is needed
    // console.log(localStorage.getItem("hasPaid"));
    // if (!localStorage.getItem("token")) {
    //   navigate("/login");
    // }
    // if (localStorage.getItem("hasPaid") !== "true") {
    //   setShowPayment(true);
    //   console.log("Access denied. Payment required.");
    //   return;
    // }
    if (song.document) {
      setPdfUrl(song.document);
      setShowPdfModal(true);
    } else {
      alert("PDF not available for this song.");
    }
  };

  const handleClosePdf = () => {
    setPdfUrl(null);
    setShowPdfModal(false);
  };

  const handleBackToCategories = () => {
    setShowSongsView(false);
    setSelectedCategory(null);
    setSearchTerm("");
  };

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

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <>
    <Helmet>
      <title>Music Sheets - Umuziki Gatolika</title>
      <link rel="canonical" href="https://umuzikigatolika.com/music-sheets" />
      <meta
        name="description"
        content="Discover Umuziki Gatolika, the premier platform for Catholic music enthusiasts. Explore, share, and celebrate sacred music with our vibrant community."
      />
    </Helmet>
      <Row
        style={{
          background: theme === "dark" ? "#121212" : "#f8f9fa",
          color: theme === "dark" ? "#fff" : "#121212",
        }}
      >
        {/* ===== Sidebar (visible unless on mobile and showing songs) ===== */}
        {!isMobileView || !showSongsView ? (
          <Col xs={12} lg={3} className="p-2">
            <SideBar
              category={songCategories}
              isLoading={isLoading}
              onClickCategory={handleClickCategory}
            />
          </Col>
        ) : null}

        {/* ===== Main content (songs list) ===== */}
        {(!isMobileView || showSongsView) && (
          <Col xs={12} lg={9} className="p-3">
            {/* Back button only on mobile */}
            {isMobileView && showSongsView && (
              <Button
                variant={theme === "dark" ? "secondary" : "outline-secondary"}
                className="mb-3"
                onClick={handleBackToCategories}
              >
                <i className="bi bi-arrow-left me-2"></i> Back to Categories
              </Button>
            )}

            {/* Search */}
            <InputGroup
              className="mb-3 shadow-sm rounded-3"
              style={{
                background: theme === "dark" ? "#1e1e1e" : "#fff",
              }}
            >
              <InputGroup.Text
                className="border-end-0"
                style={{ background: theme === "dark" ? "#1e1e1e" : "#fff" }}
              >
                <i
                  className="bi bi-search"
                  style={{ color: theme === "dark" ? "#ccc" : "#6c757d" }}
                ></i>
              </InputGroup.Text>
              <Form.Control
                placeholder="Search songs by title or composer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-start-0 outline-none"
                style={{
                  background: theme === "dark" ? "#1e1e1e" : "#fff",
                  color: theme === "dark" ? "#fff" : "#121212",
                }}
              />
            </InputGroup>

            {/* Loading */}
            {isDataLoading ? (
              <div className="text-center py-5">
                <Spinner
                  animation="border"
                  variant={theme === "dark" ? "light" : "secondary"}
                />
                <p className="mt-2">Loading songs...</p>
              </div>
            ) : songsToDisplay.length > 0 ? (
              <div className="d-flex flex-column">
                {selectedCategory && (
                  <h5 className="fw-bold mb-3">
                    {
                      songCategories?.categories?.find(
                        (cat: any) => cat.id === selectedCategory?.id
                      )?.name
                    }
                  </h5>
                )}

                <div
                  className="row g-2 custom-scrollbar"
                  style={{
                    maxHeight: "calc(100vh - 250px)",
                    overflowY: "auto",
                  }}
                >
                  {songsToDisplay.map((song: any) => (
                    <div key={song.id} className="col-12 col-md-6">
                      <div
                        className="p-2 border rounded-3 shadow-sm song-card"
                        onClick={() => handleOpenPdf(song)}
                        style={{
                          background: theme === "dark" ? "#1e1e1e" : "#fff",
                          color: theme === "dark" ? "#fff" : "#121212",
                          transition: "all 0.2s ease",
                          cursor: "pointer",
                        }}
                      >
                        <div className="d-flex align-items-center">
                          <p className="fw-semibold mb-0 me-1">{song.name}</p>
                          <small className="text-muted">
                            by {song.composer}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && !debouncedSearch && (
                  <div className="d-flex justify-content-center mt-3">
                    <Pagination className="pagination-custom shadow-sm">
                      <Pagination.First
                        onClick={() => handlePageChange(1)}
                        disabled={currentPage === 1}
                      />
                      <Pagination.Prev
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      />
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <Pagination.Item
                          key={i}
                          active={i + 1 === currentPage}
                          onClick={() => handlePageChange(i + 1)}
                        >
                          {i + 1}
                        </Pagination.Item>
                      ))}
                      <Pagination.Next
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      />
                      <Pagination.Last
                        onClick={() => handlePageChange(totalPages)}
                        disabled={currentPage === totalPages}
                      />
                    </Pagination>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-muted py-4 text-center">
                {selectedCategory
                  ? "No songs found in this category."
                  : "Select a category to view songs."}
              </div>
            )}
            {/* To Be uncommented when payment is needed 
          {showPayment && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                zIndex: 9999,
              }}
            >
              <PaymentOverlay
                // isLoading={paymentLoading}
                visible={showPayment}
                // onPay={handlePayment}
              />
            </div>
          )} */}
            {/* PDF Modal */}
            <Modal
              show={showPdfModal}
              onHide={handleClosePdf}
              size="xl"
              centered
            >
              <Modal.Header closeButton>
                <Modal.Title>Song PDF</Modal.Title>
              </Modal.Header>
              <Modal.Body style={{ height: "85vh" }}>
                {pdfUrl ? (
                  <iframe
                    src={pdfUrl}
                    title="Song PDF"
                    width="100%"
                    height="100%"
                    style={{ border: "none" }}
                  ></iframe>
                ) : (
                  <p className="text-center text-muted">No PDF to display.</p>
                )}
              </Modal.Body>
            </Modal>
          </Col>
        )}
      </Row>
    </>
  );
}
