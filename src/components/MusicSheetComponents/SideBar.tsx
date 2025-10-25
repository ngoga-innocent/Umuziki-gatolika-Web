import { Spinner, ListGroup, Badge } from "react-bootstrap";
import { useContext } from "react";
import { AppContext } from "../../utils/AppContext";
import { useTranslation } from "react-i18next";

interface SideBarProps {
  category: any;
  isLoading: boolean;
  onClickCategory: (item: any) => void;
}

export default function SideBar({ category, isLoading, onClickCategory }: SideBarProps) {
  const { t } = useTranslation();
  const context = useContext(AppContext);
  const { theme } = context || { theme: "light" };

  const listBg = theme === "dark" ? "dark" : "light";
  const textColor = theme === "dark" ? "text-light" : "text-dark";

  return (
    <div className={`vh-100 overflow-auto shadow-elevation bg-${listBg} ${textColor}`}>
      {isLoading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "70vh" }}>
          <Spinner animation="border" variant={theme === "dark" ? "light" : "dark"} />
        </div>
      ) : (
        <ListGroup variant="flush" className="p-2">
          {category && category?.categories?.length > 0 ? (
            category.categories.map((item: any) => (
              <ListGroup.Item
                onClick={() => onClickCategory(item)}
                key={item.id}
                action
                className={`d-flex flex-md--column flex-row justify-content-between align-items-md-center align-items-start text-capitalize ${
                  theme === "dark" ? "bg-dark text-light" : ""
                }`}
              >
                {item.name}
                <Badge bg="secondary" pill>
                  {item.song_count}
                </Badge>
              </ListGroup.Item>
            ))
          ) : (
            <div className="text-muted text-center">{t("noCategories")}</div>
          )}
        </ListGroup>
      )}
    </div>
  );
}
