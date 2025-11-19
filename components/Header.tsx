"use client";

import Link from "next/link";
import styled from "styled-components";

const HeaderWrapper = styled.header`
    background-color: #7a1a1a;
    color: #f7f3c7;
    padding: 16px 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-bottom: 3px solid #f7f3c7;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
`;

const Title = styled.h2`
    margin: 0;
    font-size: 1.75rem;
    font-weight: bold;
    color: #f7f3c7;
`;

export default function Header() {
    return (
        <HeaderWrapper>
            <Title>CS391 URL Shortener</Title>
        </HeaderWrapper>
    );
}