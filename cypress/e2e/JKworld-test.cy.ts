import { transform } from 'cypress/types/lodash';

describe('JK World Test', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  //Main 화면

  // it('Light, Dark Mode Test', () => {
  //   cy.get('.mode-container').should('exist');
  //   cy.get('.mode-container').should('have.class', 'light');
  //   cy.get('.theme-btn.light').should('have.class', 'active');
  //   cy.get('.theme-btn.dark').click();
  //   cy.get('.mode-container').should('have.class', 'dark');
  // });

  // it('Light -> Dark -> Light Mode Test', () => {
  //   // Light Mode Check
  //   cy.get('.mode-container').should('exist');
  //   cy.get('.mode-container').should('have.class', 'light');
  //   cy.get('.theme-btn.light').should('have.class', 'active');
  //   cy.wait(1000);

  //   // Dark Mode Check
  //   cy.get('.theme-btn.dark').click();
  //   cy.get('.mode-container').should('have.class', 'dark');
  //   cy.get('.theme-btn.dark').should('have.class', 'active');
  //   cy.get('.theme-btn.light').should('not.have.class', 'active');
  //   cy.wait(1000);

  //   // Again Light Mode Check
  //   cy.get('.theme-btn.light').click();
  //   cy.get('.mode-container').should('have.class', 'light');
  //   cy.get('.theme-btn.light').should('have.class', 'active');
  //   cy.get('.theme-btn.dark').should('not.have.class', 'active');
  //   cy.wait(1000);
  // });

  // it('Main Screen Scroll Function Check', () => {
  //   cy.scrollTo('bottom');
  //   cy.wait(1000);
  //   cy.scrollTo('top');
  //   cy.wait(1000);
  // });

  it('header bar check', () => {
    cy.get('.header')
      .should('exist')
      .and('be.visible')
      .invoke('css', 'position')
      .should('match', /fixed/);

    // When light Mode

    cy.get('.header').invoke('css', 'background-color').as('initialColor');
    cy.get('.header').invoke('css', 'box-shadow').as('initialShadow');
    cy.scrollTo(0, 100);
    cy.wait(100);
    cy.get('@initialColor').then((initialColor) => {
      cy.get('.header')
        .invoke('css', 'background-color')
        .should('eq', 'rgb(246, 243, 239)');
    });
    cy.get('@initialShadow').then((initialShadow) => {
      cy.get('.header')
        .invoke('css', 'box-shadow')
        .should('eq', 'rgba(0, 0, 0, 0.5) 0px 2px 6px 0px');
    });

    cy.scrollTo('top');
    cy.wait(1000);
    cy.get('.header')
      .invoke('css', 'position')
      .should('match', /fixed|sticky/);

    cy.get('.header').should(($el) => {
      const rect = $el[0].getBoundingClientRect();
      expect(rect.top).to.be.closeTo(0, 5);
    });

    // When Dark Mode
    cy.get('.header').invoke('css', 'background-color').as('initialColor');
    cy.get('.header').invoke('css', 'box-shadow').as('initialShadow');
    cy.scrollTo('bottom');
    cy.get('@initialShadow').then((initialShadow) => {
      cy.get('.header').invoke('css', 'box-shadow').should('eq', initialShadow);
    });
    cy.get('.theme-btn.dark').click();
    cy.get('.mode-container').should('have.class', 'dark');
    cy.get('.theme-btn.dark').should('have.class', 'active');
    cy.get('.theme-btn.light').should('not.have.class', 'active');

    cy.get('.header')
      .invoke('css', 'background-color')
      .as('initialColor')
      .then((initialColor) => {
        console.log(initialColor);
      });
    cy.get('.header').invoke('css', 'box-shadow').as('initialShadow');
    cy.scrollTo('bottom');
    cy.wait(100);
    cy.get('@initialShadow').then(() => {
      cy.get('.header')
        .invoke('css', 'box-shadow')
        .should('eq', 'rgb(0, 255, 255) 0px 2px 6px 0px');
    });
    cy.scrollTo('top');

    cy.get('.header')
      .invoke('css', 'box-shadow')
      .should('eq', 'rgb(0, 255, 255) 0px 2px 6px 0px');
  });

  // it('Mouse Hover Event Check', () => {
  //   cy.get('.main_bar')
  //     .realHover()
  //     .should('have.css', 'transform')
  //     .and((transform) => {
  //       expect(transform).not.to.equal('none');
  //     });

  //   cy.get('.Blog')
  //     .realHover()
  //     .should('have.css', 'background-image')
  //     .and('include', 'linear-gradient');

  //   cy.get('.github')
  //     .realHover()
  //     .should('have.css', 'background-image')
  //     .and('include', 'linear-gradient');

  //   cy.get('.about_Me')
  //     .realHover()
  //     .should('have.css', 'background-image')
  //     .and('include', 'linear-gradient');
  // });

  // it('Link Check', () => {
  //   cy.get('a.blogLink') // 해당 링크 요소를 가져와서
  //     .should('have.attr', 'href', 'https://blog.naver.com/kosy17') // 링크 확인하고
  //     .invoke('removeAttr', 'target') // 새 창에서 열리면 Cypress가 못 따라가니 target 제거
  //     .click(); // 클릭함

  //   cy.origin('https://blog.naver.com', () => {
  //     cy.url().should('include', 'blog.naver.com/kosy17');
  //   });

  //   //원래 Page로 돌아간 후 돌아왔는지 확인 작엄
  //   cy.visit('http://localhost:8080');
  //   cy.url().should('include', 'localhost:8080');

  //   cy.get('a.githubLink')
  //     .should('have.attr', 'href', 'https://github.com/JeongHwan96')
  //     .invoke('removeAttr', 'target')
  //     .click();

  //   cy.origin('https://github.com', () => {
  //     cy.url().should('include', 'github.com/JeongHwan96');
  //   });

  //   cy.visit('http://localhost:8080');
  //   cy.url().should('include', 'localhost:8080');

  //   cy.get('a.aboutMeLink')
  //     .should('have.attr', 'href', '/AboutMe')
  //     .invoke('removeAttr', 'target')
  //     .click();

  //   cy.visit('http://localhost:8080');
  //   cy.url().should('include', 'localhost:8080');
  // });

  // About Me
  // it('AboutMe Check', () => {
  //   cy.get('a.aboutme')
  //     .should('have.attr', 'href', '/AboutMe')
  //     .invoke('removeAttr', 'target')
  //     .click();
  //   cy.scrollTo('bottom');
  //   cy.wait(1000);
  //   cy.scrollTo('top');
  //   cy.wait(1000);
  //   cy.get('.mode-container').then(($modecontainer) => {
  //     if ($modecontainer.hasClass('light')) {
  //       cy.get('.theme-btn.dark').click();
  //       cy.get('.mode-container').should('have.class', 'dark');
  //       cy.scrollTo('bottom');
  //       cy.wait(1000);
  //       cy.scrollTo('top');
  //     } else {
  //       cy.get('.theme-btn.light').click();
  //       cy.get('.mode-container').should('have.class', 'light');
  //       cy.get('.theme-btn.light').should('have.class', 'active');
  //       cy.get('.theme-btn.dark').should('not.have.class', 'active');
  //       cy.scrollTo('bottom');
  //       cy.wait(1000);
  //       cy.scrollTo('top');
  //     }
  //     cy.get('a.about_qna')
  //       .should('have.attr', 'href', '/QnA/')
  //       .invoke('removeAttr', 'target')
  //       .click();
  //     cy.wait(1000);
  //     cy.visit('http://localhost:8080/AboutMe');
  //     cy.url().should('include', 'localhost:8080');
  //   });
  // });

  //  QnA
  // it('Q&A Check', () => {
  //   cy.get('a.qna')
  //     .should('have.attr', 'href', '/QnA')
  //     .invoke('removeAttr', 'target')
  //     .click();

  //   cy.get('.qna-card')
  //     .realHover()
  //     .invoke('css', 'box-shadow')
  //     .should('eq', 'rgba(0, 0, 0, 0.1) 0px 8px 16px 0px');

  //   cy.scrollTo('bottom');
  //   cy.wait(1000);
  //   cy.scrollTo('top');
  // });

  // it('Project Check - Hover, Open, Close All Modals', () => {
  //   // 페이지 이동
  //   cy.get('a.project')
  //     .should('have.attr', 'href', '/Project')
  //     .invoke('removeAttr', 'target')
  //     .click();

  //   // 이미지가 7개인지 확인
  //   cy.get('.projectImage').should('have.length', 7);

  //   // 순차적으로 Hover → 클릭 → 모달 닫기
  //   cy.get('.projectImage').each(($img, index) => {
  //     cy.wrap($img)
  //       .scrollIntoView()
  //       .realHover()
  //       .should(
  //         'have.css',
  //         'box-shadow',
  //         'rgba(0, 255, 255, 0.04) 0px 0px 0.574958px 0px'
  //       );

  //     cy.wrap($img).click({ force: true }); // 헤더 고정 등으로 가려진 경우 대비

  //     // 모달이 열렸는지 확인
  //     cy.get(
  //       '.modal-container, .showModal, .managershowModal, .WeddingCheck, .SKshowModal'
  //     )
  //       .should('exist')
  //       .and('be.visible');

  //     // 닫기 버튼 클릭
  //     cy.get('.CloseButton').should('be.visible').click({ force: true });

  //     // 모달이 닫혔는지 확인
  //     cy.get(
  //       '.modal-container, .showModal, .managershowModal, .WeddingCheck, .SKshowModal'
  //     ).should('not.be.visible');
  //   });
  // });
});
