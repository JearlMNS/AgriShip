# User stories #

## US0: Display name ##

As a user, I want to enter my display name, so that my listings and chats show who I am.

- AC0.1<passed>: Given I open the app for the first time, when the page loads, then I am asked for my display name.
- AC0.2<passed>: Given I entered my name, when I come back later, then I am not asked again.
- AC0.3<passed>: Given I leave the name empty, when I submit, then I see an error and cannot continue.

## US1: Browse listings ##

As a shopper, I want to see produce listings on the product page, so that I can compare what is available.

- AC1.1<passed>: Given I open the product page, when it loads, then I see products in a card grid.
- AC1.2<passed>: Given I look at a card, then I see its image, price, and available stock.
- AC1.3<passed>: Given there are no listings, when the page loads, then I see "No products yet."

## US2: View product details

As a shopper, I want to click a card to see more, so that I can decide before I contact the seller.

- AC2.1<passed>: Given I am on the product page, when I click a card, then a popup opens.
- AC2.2<passed>: Given the popup is open, then I see the picture, price, description, location, seller name, and a "Chat with seller" button.
- AC2.3<passed>: Given the popup is open, when I click the close button or press Escape, then it closes.

## US3: Chat with the seller

As a shopper, I want to message the seller, so that I can ask questions or arrange a purchase.

- AC3.1<passed>: Given the popup is open, when I click "Chat with seller", then I go to the chat page for that product.
- AC3.2 <passed>: Given I am on the chat page, when I type a message and send it, then it appears in the conversation.
- AC3.3<passed>: Given I try to send an empty message, then nothing is sent.
- AC3.4<passed>: Given I am the owner of the listing, then I do not see "Chat with seller" on my own product.

## US4: Post a product

As a seller, I want to post my product, so that shoppers can find it.

- AC4.1<passed>: Given I open the post form, then I can enter an image, product name, price, unit, stock, description, and location.
- AC4.2<passed>: Given I filled in everything correctly, when I click Post, then a new card appears on the product page.
- AC4.3<passed>: Given a field is empty or the price or stock is zero or less, when I click Post, then I see an error and nothing is posted.

## US5: Take down a listing

As a seller, I want to delete a listing, so that sold-out products are not shown anymore.

- AC5.1<passed>: Given I am viewing my own listing, when I click "Delete listing", then I am asked to confirm.
- AC5.2<passed>: Given I confirm, then the listing is removed from the product page and from my profile.
- AC5.3<passed>: Given I cancel, then the listing stays.

## US6: My listings

As a seller, I want to see all my listings in my profile, so that I can manage them and see interest.

- AC6.1<passed>: Given I posted several products, when I open my profile, then I see all of them.
- AC6.2<passed>: Given I look at a listing in my profile, then I see its name, stock, and the number of chats on it.
- AC6.3<passed>: Given I have no listings, then I see "You have not posted anything yet."

## US7: Update stock

As a seller, I want to update the stock of my listing, so that shoppers see how much is really left.

- AC7.1<passed>: Given I am viewing my own listing in my profile, then I see an "Update stock" option.
- AC7.2<passed>: Given I enter a new stock number and save, then the product page and the popup show the new number.
- AC7.3<passed>: Given I enter a negative number or something that is not a number, when I save, then I see an error and the stock does not change.
- AC7.4<passed>: Given I set the stock to 0, then the card shows a "Sold out" label and I can delete the listing.