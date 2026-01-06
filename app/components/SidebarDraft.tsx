export default function SidebarDraft() {
  return (
    <div className="sidebar-draft">
      <h3 className="sidebar-draft__title">Чорновик</h3>
      <div className="sidebar-draft__list">
        <div className="sidebar-draft__item">
          <h4 className="sidebar-draft__item_title">Викладач англійскої мови</h4>
          <div className="sidebar-draft__item_info">
            <span className="sidebar-draft__item_salary">15 000 - 30 000 грн</span>
            <span className="sidebar-draft__item_location">Віддалено</span>
          </div>
          <button className="sidebar-draft__item_comment">Додати комментар</button>
        </div>
        <div className="sidebar-draft__item">
          <h4 className="sidebar-draft__item_title">Маркетолог</h4>
          <div className="sidebar-draft__item_info">
            <span className="sidebar-draft__item_salary">15 000 - 30 000 грн</span>
            <span className="sidebar-draft__item_location">Харків</span>
          </div>
          <button className="sidebar-draft__item_comment">Додати комментар</button>
        </div>
        <div className="sidebar-draft__item">
          <h4 className="sidebar-draft__item_title">Дизайнер</h4>
          <div className="sidebar-draft__item_info">
            <span className="sidebar-draft__item_salary">15 000 - 30 000 грн</span>
            <span className="sidebar-draft__item_location">Харків</span>
          </div>
          <button className="sidebar-draft__item_comment">Додати комментар</button>
        </div>
      </div>
      <button className="sidebar-draft__submit">Відправити всім резюме</button>
    </div>
  )
}

