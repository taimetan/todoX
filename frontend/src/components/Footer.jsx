import React from "react";

const Footer = ({ completeTasksCount = 0, activeTasksCount = 0 }) => {
  return (
    <>
      {completeTasksCount + activeTasksCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {completeTasksCount > 0 && (
              <>
                🎉 Tuyệt vời! Bạn đã hoàn thành {completeTasksCount} việc
                {activeTasksCount > 0 &&
                  `, còn ${activeTasksCount} việc nữa thôi. Cố lên!`}
              </>
            )}

            {completeTasksCount === 0 && activeTasksCount > 0 && (
              <>Hãy bắt đầu làm {activeTasksCount} công việc nào!</>
            )}
          </p>
        </div>
      )}
      {activeTasksCount === 0 && (
        <p className="text-center">Hãy bắt đầu tạo công việc nào!</p>
      )}
    </>
  );
};

export default Footer;
