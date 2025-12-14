import React from "react";
import Card from "../../common/Card";

const TermCard = ({
  id,
  name,
  secondName,
  functionType,
  functionParams = [],
  onClick,
  color,
}) => {
  const uniqueParams = Array.from(new Set(functionParams));

  const paramsText = () => {
    if (!functionType) return "-"
    let type = functionType;
    if (type === "Trapezoidal") type = "Tri"
    return `${type}(${uniqueParams
      .map((p) => {
        const num = typeof p === "number" ? p : Number(p);
        return Number.isFinite(num) ? num.toFixed(3) : String(p);
      })
      .join(", ")})
    `
  }

  return (
    <Card width="100%" height="125px" cursor="pointer" onClick={onClick}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "15px",
      }}>
        <div style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "3px",
        }}>
          <div style={{
            fontSize: "18px",
          }}>{secondName}</div>
          <div style={{
            fontSize: "14px",
            color: "#2563EB"
          }}>{name}</div>
        </div>
        <div style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          fontSize: "12px"
        }}>
          Функция: {paramsText()}
        </div>
      </div>
    </Card>
  );
};

export default TermCard;
