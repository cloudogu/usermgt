import {patCountBadge, readPATCount, firstPATPage, findPATRow} from "./pat-helpers";
import '@bahmutov/cy-api'
import {Then} from "@badeball/cypress-cucumber-preprocessor";
import env from "@cloudogu/dogu-integration-test-library/lib/environment_variables";
import {getLatestMailBodyForRecipient} from "./mailpit-helpers";

Then("the user is asked to change his password", function () {
    //cy.get('div[data-testid="login-reset-pw-msg"]').should('be.visible')
    cy.get('input[data-testid="password-input"]').should('be.visible')
    cy.get('input[data-testid="confirmedPassword-input"]').should('be.visible')
});

Then("the password reset flag is not visible", function () {
    cy.get('label[data-testid="pwdReset-label"]').should('not.exist')
})

Then("the password reset flag is unchecked", function () {
    cy.get('label[data-testid="pwdReset-label"]').should('be.visible')
    cy.get('input[data-testid="pwdReset-checkbox"]').should('not.be.checked')
})

Then("the user has no administrator privileges in the dogu", function () {
    //not possible for usermgt as there is no distinction between normal user and admin
    //only the CES manager has extended permissions, not the admin
});

Then("the user has administrator privileges in the dogu", function () {
    //not possible for usermgt as there is no distinction between normal user and admin
    //only the CES manager has extended permissions, not the admin
});

Then("the password entry is marked as invalid", function () {
    // Since the validation is only carried out when the text field loses its focus,
    // the change of focus is effected by clicking on another position.
    cy.get('input[data-testid="confirmPassword-input"]').click()
    cy.get('input[data-testid="password-input"]').should('have.class', 'border-textfield-danger-border')
    cy.get('div[data-testid="password-input-error-errors"]').should('be.visible')
});

Then("the password entry is marked as valid", function () {
    // Since the validation is only carried out when the text field loses its focus,
    // the change of focus is effected by clicking on another position.
    cy.get('input[data-testid="confirmPassword-input"]').click()
    cy.get('input[data-testid="password-input"]').should('not.have.class', 'border-textfield-danger-border')
    cy.get('div[data-testid="password-input-error-errors"]').should('not.exist')
});

Then("all password rules are displayed", function () {
    cy.get('span[data-testid="password-input-error-0"]').should('be.visible')
    cy.get('span[data-testid="password-input-error-1"]').should('be.visible')
    cy.get('span[data-testid="password-input-error-2"]').should('be.visible')
    cy.get('span[data-testid="password-input-error-3"]').should('be.visible')
    cy.get('span[data-testid="password-input-error-4"]').should('be.visible')

    cy.get('div[data-testid="password-input-error-errors"]').contains('The password must contain at least 14 characters.')
    cy.get('div[data-testid="password-input-error-errors"]').contains('The password must contain at least one capital letter.')
    cy.get('div[data-testid="password-input-error-errors"]').contains('The password must contain at least one lower case letter.')
    cy.get('div[data-testid="password-input-error-errors"]').contains('The password must contain at least 1 number.')
    cy.get('div[data-testid="password-input-error-errors"]').contains('The password must not contain only spaces.')
});

Then("the password-confirm entry is marked as invalid", function () {
    // Since the validation is only carried out when the text field loses its focus,
    // the change of focus is effected by clicking on another position.
    cy.get('input[data-testid="password-input"]').click()
    cy.get('input[data-testid="confirmPassword-input"]').should('have.class', 'border-textfield-danger-border')
    cy.get('div[data-testid="confirmPassword-input-error-errors"]').should('be.visible')
});

Then("the password-confirm entry is marked as valid", function () {
    // Since the validation is only carried out when the text field loses its focus,
    // the change of focus is effected by clicking on another position.
    cy.get('input[data-testid="password-input"]').click()
    cy.get('input[data-testid="confirmPassword-input"]').should('not.have.class', 'border-textfield-danger-border')
    cy.get('div[data-testid="confirmPassword-input-error-errors"]').should('not.exist')
});

Then("the password-confirm rules are displayed", function () {
    cy.get('span[data-testid="confirmPassword-input-error-0"]').should('be.visible')
    cy.get('div[data-testid="confirmPassword-input-error-errors"]').contains('Passwords must match.')
});

Then("the user {string} was created",function (username:string) {
    env.GetAdminCredentials().then(({AdminUsername, AdminPassword}) => {
        cy.api({
            method: "GET",
            url: Cypress.config().baseUrl + "/usermgt/api/users/" + username,
            auth: {
                user: AdminUsername,
                pass: AdminPassword
            },
        }).then((response) => {
            expect(response.status).to.eq(200)
        })
    })
})

Then("the user {string} does not exists",function (username:string) {
    cy.clearCookies();
    env.GetAdminCredentials().then(({AdminUsername, AdminPassword}) => {
        cy.request({
            method: "GET",
            url: Cypress.config().baseUrl + "/usermgt/api/users/" + username,
            auth: {
                user: AdminUsername,
                pass: AdminPassword
            },
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(404)
        })
    })
})

Then("the users-page is shown", function () {
    cy.get('h1').contains("Users")
    cy.get('table[data-testid="users-table"]').should('be.visible')
    cy.get('button[data-testid="user-create"]').contains('Create user')
    cy.get('form[data-testid="users-filter"]').should('be.visible')
});

Then("the users-page contains the user {string}", function (username:string) {
    cy.get(`tr[data-testid="users-row-${username}"]`).as('row');
    cy.get('@row').should('be.visible');
    cy.get('@row').find("td").should('have.length', 4);
    cy.get('@row').find("td:nth-of-type(1)").contains(username);
    cy.get('@row').find("td:nth-of-type(4)").find(`a[id="${username}-edit-link"]`).should('be.visible');
    cy.get('@row').find("td:nth-of-type(4)").find(`button[id="${username}-delete-button"]`).should('be.visible');
});

Then("the users-page contains the displayName {string}", function (displayName:string) {
    cy.get('table[data-testid="users-table"]')
        .find('tr td:nth-of-type(2)').filter(`:contains("${displayName}")`).parent().as('row');
    cy.get('@row').should('be.visible');
    cy.get('@row').find("td").should('have.length', 4);
    cy.get('@row').find("td:nth-of-type(2)").contains(displayName);
});


Then("the users-page contains at least {string} users", function (userCountNum: string) {
    const userCount = parseInt(userCountNum);
    cy.get('table[data-testid="users-table"] tbody tr').should('have.length.gte', userCount);
});

Then("the users-page contains exactly {string} users", function (userCountNum: string) {
    const userCount = parseInt(userCountNum);
    cy.get('.animate-spin').should('not.exist');
    cy.get('table[data-testid="users-table"] tbody tr').should('have.length', userCount);
});

Then("the new-user-page is shown", function () {
    cy.get('h1').contains("New user")
    cy.get('input[data-testid="username-input"]').should('be.visible')
    cy.get('input[data-testid="givenname-input"]').should('be.visible')
    cy.get('input[data-testid="surname-input"]').should('be.visible')
    cy.get('input[data-testid="displayName-input"]').should('be.visible')
    cy.get('input[data-testid="mail-input"]').should('be.visible')
    cy.get('input[data-testid="password-input"]').should('be.visible')
    cy.get('input[data-testid="confirmPassword-input"]').should('be.visible')
    cy.get('div[data-testid="groups"]').should('be.visible')
    cy.get('button[data-testid="save-button"]').should('be.visible')
    cy.get('button[data-testid="back-button"]').should('be.visible')
});

Then("the username-field is marked as invalid", function () {
    // Since the validation is only carried out when the text field loses its focus,
    // the change of focus is effected by clicking on another position.
    cy.get('h1').click()
    cy.get('input[data-testid="username-input"]').should('have.class', 'border-textfield-danger-border')
    cy.get('div[data-testid="username-input-error-errors"]').should('be.visible')
    cy.get('div[data-testid="username-input-error-errors"]').contains('Must contain at least 2 characters')
});

Then("an user-exists-error is shown an the fields are marked invalid", function () {
    cy.get('.border-alert-danger-inverse-border').should('be.visible').as("notification");
    cy.get('@notification').contains(/A user with the username .* already exists./);
    cy.get('@notification').contains(/A user with the E-Mail .* already exists./);
    cy.get('input[data-testid="username-input"]').should('have.class', 'border-textfield-danger-border')
    cy.get('input[data-testid="mail-input"]').should('have.class', 'border-textfield-danger-border')
});

Then("a group named {string} is assigned to the user", function (group: string) {
    cy.get('table[data-testid="groups-table"] tbody tr').contains(group);
})

Then("the edit-user-page for user {string} is shown", function (name: string) {
    cy.get('h1').contains("Edit user")
    cy.get('input[data-testid="username-input"]').should('have.value', name)
    cy.get('input[data-testid="username-input"]').should('be.disabled')
    cy.get('input[data-testid="givenname-input"]').should('be.visible')
    cy.get('input[data-testid="surname-input"]').should('be.visible')
    cy.get('input[data-testid="displayName-input"]').should('be.visible')
    cy.get('input[data-testid="mail-input"]').should('be.visible')
    cy.get('input[data-testid="password-input"]').should('be.visible')
    cy.get('input[data-testid="confirmPassword-input"]').should('be.visible')
    cy.get('div[data-testid="groups"]').should('be.visible')
    cy.get('button[data-testid="save-button"]').should('be.visible')
    cy.get('button[data-testid="back-button"]').should('be.visible')
});

Then("the user has no groups", function () {
    cy.get('table[data-testid="groups-table"] tbody tr').contains("No groups assigned");
})

/* GROUPS */

Then("the groups-page is shown", function () {
    cy.get('h1').contains("Groups")
    cy.get('table[data-testid="groups-table"]').should('be.visible')
    cy.get('button[data-testid="group-create"]').contains('Create Group')
    cy.get('form[data-testid="groups-filter"]').should('be.visible')
});

Then("the groups-page contains the group {string}", function (groupName:string) {
    cy.get(`tr[data-testid="groups-row-${groupName}"]`).as('row');
    cy.get('@row').should('be.visible');
    cy.get('@row').find("td").should('have.length', 4);
    cy.get('@row').find("td:nth-of-type(1)").contains(groupName);
    cy.get('@row').find("td:nth-of-type(4)").find(`a[id="${groupName}-edit-link"]`).should('be.visible');
    cy.get('@row').find("td:nth-of-type(4)").find(`button[id="${groupName}-delete-button"]`).should('be.visible');
});

Then("the groups-page contains the group-description {string}", function (description:string) {
    cy.get('table[data-testid="groups-table"]')
        .find('tr td:nth-of-type(2)').filter(`:contains("${description}")`).parent().as('row');
    cy.get('@row').should('be.visible');
    cy.get('@row').find("td").should('have.length', 4);
    cy.get('@row').find("td:nth-of-type(2)").contains(description);
});

Then("the groups-page contains at least {string} groups", function (groupCountNum: string) {
    const groupCount = parseInt(groupCountNum);
    cy.get('table[data-testid="groups-table"] tbody tr').should('have.length.gte', groupCount);
});

Then("the groups-page contains exactly {string} groups", function (groupCountNum: string) {
    const groupCount = parseInt(groupCountNum);
    cy.get('.animate-spin').should('not.exist');
    cy.get('table[data-testid="groups-table"] tbody tr').should('have.length', groupCount);
});

Then("the new-group-page is shown", function () {
    cy.get('h1').contains("New Group")
    cy.get('input[data-testid="name-input"]').should('be.visible')
    cy.get('textarea[data-testid="description-area"]').should('be.visible')
    cy.get('div[data-testid="members"]').should('be.visible')
    cy.get('button[data-testid="save-button"]').should('be.visible')
    cy.get('button[data-testid="back-button"]').should('be.visible')
});

Then("the group-name-field is marked as invalid", function () {
    // Since the validation is only carried out when the text field loses its focus,
    // the change of focus is effected by clicking on another position.
    cy.get('h1').click()
    cy.get('input[data-testid="name-input"]').should('have.class', 'border-textfield-danger-border')
    cy.get('div[data-testid="name-input-error-errors"]').should('be.visible')
    cy.get('div[data-testid="name-input-error-errors"]').contains('Minimum length is 2 characters')
});

Then("a user named {string} is member of the group", function (username: string) {
    cy.get('table[data-testid="members-table"] tbody tr').contains(username);
})

Then("the group has {string} members", function (memberNum: string) {
    const memberCount = parseInt(memberNum);
    cy.get('table[data-testid="members-table"] tbody tr').should('have.length', memberCount);
})

Then("the group has no members", function () {
    cy.get('table[data-testid="members-table"] tbody tr').contains("No members assigned");
})

Then("the edit-group-page for group {string} is shown", function (name: string) {
    cy.get('h1').contains("Edit group")
    cy.get('input[data-testid="name-input"]').should('have.value', name)
    cy.get('input[data-testid="name-input"]').should('be.disabled')
    cy.get('textarea[data-testid="description-area"]').should('be.visible')
    cy.get('div[data-testid="members"]').should('be.visible')
    cy.get('button[data-testid="save-button"]').should('be.visible')
    cy.get('button[data-testid="back-button"]').should('be.visible')
});

Then("a success alert will be shown containing the text {string}", function (name: string) {
    cy.get('.border-alert-primary-inverse-border').should('be.visible');
    cy.get('.border-alert-primary-inverse-border').contains(name);
});

Then("an access denied message will be shown", function () {
    cy.get('h1[data-testid="access-denied-message"]').should('be.visible');
});

Then("users, groups, user import and import overview should not be visible in the navbar", function () {
    cy.get('li[data-testid="cloudogu-navbar-li-/users"]').should('not.exist')
    cy.get('li[data-testid="cloudogu-navbar-li-/groups"]').should('not.exist')
    cy.get('li[data-testid="cloudogu-navbar-li-/users/import"]').should('not.exist')
    cy.get('li[data-testid="cloudogu-navbar-li-/summaries"]').should('not.exist')
});

Then("users, groups, user import and import overview should be visible in the navbar", function () {
    cy.get('li[data-testid="cloudogu-navbar-li-/users"]').should('be.visible')
    cy.get('li[data-testid="cloudogu-navbar-li-/groups"]').should('be.visible')
    cy.get('li[data-testid="cloudogu-navbar-li-/users/import"]').should('be.visible')
    cy.get('li[data-testid="cloudogu-navbar-li-/summaries"]').should('be.visible')
});

Then("the account page for user {string} is shown", function (username: string)  {
    cy.get('h1').contains("Account")
    cy.get('input[data-testid="username-input"]').should('have.value', username)
});

Then("the user import page is shown", function () {
    cy.get('h1').contains("User import")
    cy.get('p').invoke('find','a').invoke('attr', 'href').should('match', /(https:\/\/classic-docs\.cloudogu\.com\/en\/usermanual\/usermanagement\/)|(https:\/\/classic-docs\.cloudogu\.com\/de\/usermanual\/usermanagement\/)/)
    cy.get('input[data-testid="userImport-input"]').should('be.visible')
    cy.get('button[data-testid="upload-button"]').should('be.visible')
    cy.get('button[data-testid="upload-button"]').should('be.disabled')
    cy.get('button[data-testid="reset-button"]').should('be.visible')
    cy.get('button[data-testid="reset-button"]').should('be.disabled')
})

Then("a table of the file content for the file {string} is displayed", function (filename: string) {
    cy.get('h2').contains("Content of the CSV file")
    cy.get('table').should('be.visible')
    cy.get('tr').as('row')
    cy.get('@row').should('be.visible')
    cy.fixture(filename).then(data => data.split('\n')).then((data) => {
        let length = data.length;
        let i: number;
        for(i = 1; i == length; i++){
            let userInfo = data[i].split(',')
            cy.get('@row').find("td:nth-of-type(1)").contains(userInfo[0])
            cy.get('@row').find("td:nth-of-type(2)").contains(userInfo[1])
            cy.get('@row').find("td:nth-of-type(3)").contains(userInfo[2])
            cy.get('@row').find("td:nth-of-type(4)").contains(userInfo[3])
            cy.get('@row').find("td:nth-of-type(5)").contains(userInfo[4])
            cy.get('@row').find("td:nth-of-type(6)").contains(userInfo[5])
            cy.get('@row').find("td:nth-of-type(7)").contains(userInfo[6])
        }
    })
    cy.get('button[data-testid="upload-button"]').should('be.visible').and('not.be.disabled')
    cy.get('button[data-testid="reset-button"]').should('be.visible').and('not.be.disabled')
})

Then("the import result is downloaded and contains information regarding {string} created, {string} updated and {string} skipped accounts in the file {string}", function (created: string, updated: string, skipped: string, fileName: string) {
    // To test the download, the generated import ID is extracted from the URL
    cy.url()
        .then(url => {
            let urlSplit = url.split("/");
            let fileId = urlSplit[6];
            cy.readFile("cypress/downloads/" + fileId + ".json").then((fileContent) => {
                expect(fileContent.importID).to.eq(fileId)
                expect(fileContent.filename).to.eq(fileName)
                expect(fileContent.timestamp).contains(/[0-9]+/)
                expect(fileContent.summary.importID).to.eq(fileId)
                expect(fileContent.summary.filename).to.eq(fileName)
                expect(fileContent.summary.timestamp).contains(/[0-9]+/)
                expect(fileContent.summary.summary.created).to.eq(parseInt(created))
                expect(fileContent.summary.summary.updated).to.eq(parseInt(updated))
                expect(fileContent.summary.summary.skipped).to.eq(parseInt(skipped))
            })
        })
})

Then("the table shows the error message {string}", function (errorMessage: string) {
    cy.get('details[data-testid="skipped-import-details"]').invoke('attr', 'open').should('exist')
    cy.get('details[data-testid="skipped-import-details"]').invoke('find', 'table').should('be.visible')
    cy.get('tr').as('row')
    cy.get('@row').should('be.visible')
    cy.get('td[data-testid="import-error-message"]').contains(errorMessage)
})

Then("the new user {string} was not added", function (username: string) {
    cy.get('table').should('be.visible')
    cy.get('tr').as('row')
    cy.get('@row').should('be.visible')
    cy.get('@row').invoke('text').should('not.equal', username)
})

Then("a table with the import information {string} regarding the file {string} is shown", function (importInfo: string, fileName: string) {
    cy.get('h1').contains("Import overviews")
    cy.get('table').should('be.visible')
    cy.get('tr').as('row')
    cy.get('@row').should('be.visible')
    cy.get('@row').find("td:nth-of-type(1)").contains(fileName)
    cy.get('@row').find("td:nth-of-type(3)").contains(importInfo)
})

Then("no content is displayed and upload is not possible", function () {
    cy.get('h2').should('not.exist')
    cy.get('table').should('not.exist')
    cy.get('button[data-testid="upload-button"]').should('be.visible').and('be.disabled')
    cy.get('button[data-testid="reset-button"]').should('be.visible').and('be.disabled')
})

Then("the user import page shows an import with the message {string} and the details {string}", function (message: string, details: string) {
    let messageDetails = details.split(" ")
    let status = messageDetails[0].toLowerCase()
    cy.get('h1').contains("Userimport")
    cy.get('p[data-testid="import-status-message"]').contains(message)
    cy.get('details[data-testid="' + status + '-import-details"]').invoke('find', 'summary').invoke('attr', 'text').contains(details)
    cy.get('details[data-testid="' + status + '-import-details"]').invoke('attr', 'open').should('not.exist')
    cy.get('p[data-testid="import-download-link"]').invoke('find', 'a').contains("Download import overview")
})

Then("the table shows the information about the {string} user {string}", function (importStatus: string, username: string) {
    cy.get('details[data-testid="' + importStatus + '-import-details"]').invoke('attr', 'open').should('exist')
    cy.get('details[data-testid="' + importStatus + '-import-details"]').invoke('find', 'table').should('be.visible')
    cy.get('tr').as('row')
    cy.get('@row').should('be.visible')
    cy.get('@row').find("td:nth-of-type(1)").contains(username)
})

Then("the new user {string} was added", function (username: string) {
    cy.get('table').should('be.visible')
    cy.get('tr').as('row')
    cy.get('@row').should('be.visible')
    cy.get('@row').find("td:nth-of-type(1)").contains(username)
})

Then("the password reset flag is checked", function () {
    cy.get('label[data-testid="pwdReset-label"]').should('be.visible')
    cy.get('input[data-testid="pwdReset-checkbox"]').should('be.checked')
})

Then("the import summaries page offers the possibility to delete, download or show details of the import entry", function () {
    cy.get('div').find('span').contains("Download")
    cy.get('div').find('span').contains("Details")
    cy.get('div').find('span').contains("Delete")
})

Then("the entry is removed and a message regarding the successful deletion of the entry is shown", function () {
    cy.get('table').find('tr').should('have.length', 1)
    cy.get('div').find('div').contains("The import overview was successfully deleted.")
})

Then("the user {string} has his mail updated to {string} and his display name to {string}", function (username: string, mail: string, displayName: string) {
    cy.get('table').should('be.visible')
    cy.get('tr').as('row')
    cy.get('@row').should('be.visible')
    cy.get('@row').find("td:nth-of-type(1)").contains(username)
    cy.get('@row').find("td:nth-of-type(2)").contains(displayName)
    cy.get('@row').find("td:nth-of-type(3)").contains(mail)
})

Then("the user {string} receives an email with his user details", function (username: string) {
    getLatestMailBodyForRecipient("testmail@cloudogu.de").then(body => {
        expect(body).contains("Benutzername: " + username)
        expect(body).contains("Passwort")
    })
})

/* PERSONAL ACCESS TOKENS */
Then("the PAT overview contains the PAT named {string}", (alias: string) => {
    cy.get<string>(`@patName-${alias}`).then(name => {
        firstPATPage();
        findPATRow(name);
    });
});

Then("the PAT count has increased by {int}", (increase: number) => {
    cy.get<number>("@initialPATCount").then(initialCount => {
        patCountBadge().should(badge => {
            expect(readPATCount(badge)).to.eq(initialCount + increase);
        });
    });
});

Then("the PAT count matches the remembered PAT count", () => {
    cy.get<number>("@initialPATCount").then(initialCount => {
        patCountBadge().should(badge => {
            expect(readPATCount(badge)).to.eq(initialCount);
        });
    });
});

Then("the user can retrieve users with the PAT named {string}", (alias: string) => {
    cy.get<string>("@loggedInUsername").then(username => {
        cy.get<string>(`@patToken-${alias}`).then(token => {
            cy.request({
                method: "GET",
                url: `${Cypress.config().baseUrl}/usermgt/api/account`,
                auth: {
                    username,
                    password: token,
                },
            }).then(response => {
                expect(response.status).to.eq(200);
                expect(response.body).to.have.property("username", username);
            });
        });
    });
});
