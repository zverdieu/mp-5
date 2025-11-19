"use client";

import styled from "styled-components";

const FooterWrapper = styled.footer`
    background-color: #7a1a1a;
    color: #f7f3c7;
    padding: 16px 32px;
    text-align: center;
    border-top: 3px solid #f7f3c7;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.3);

    a {
        color: #f7f3c7;
        text-decoration: underline;
        margin-left: 4px;
        font-weight: bold;
        transition: color 0.2s;

        &:hover {
            color: #e8e4b8;
        }
    }
`;

const FooterText = styled.p`
    margin: 0;
    font-size: 0.95rem;
`;

export default function Footer() {
    return (
        <FooterWrapper>
            <FooterText>
                All Rights Reserved by Zacharie Verdieu
                <a href="#">Credits</a> &#169;
            </FooterText>
        </FooterWrapper>
    );
}