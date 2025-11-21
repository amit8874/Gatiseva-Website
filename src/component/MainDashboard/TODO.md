# TODO: Remove Browse by Category Section and Show Cold Drinks & Juices Products

## Tasks
- [ ] Remove the TopCategories component from ProductListing.jsx
- [ ] Modify product fetching to show only "Cold Drinks & Juices" category products
- [ ] Update section title to reflect the category
- [ ] Test the changes in the application

## Details
- File to edit: GatiSeva/src/component/MainDashboard/ProductListing.jsx
- Remove the `<TopCategories categories={categories} />` line
- Change the fetch from `productAPI.getAllProducts()` to `productAPI.getProductsByCategoryName('Cold Drinks & Juices')`
- Update the h2 title from "All Products" to "Cold Drinks & Juices"
