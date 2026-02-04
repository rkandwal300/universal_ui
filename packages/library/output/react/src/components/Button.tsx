import * as React from "react";
import styled from "styled-components";

function Button(props: any) {
  return <Button className="universal-btn">{props.children}</Button>;
}

const Button = styled.button`
  padding: 10px 20px;
  border-radius: var(--radius, 8px);
  background-color: var(--primary, #000);
  color: white;
  border: none;
  cursor: pointer;
`;

export default Button;
