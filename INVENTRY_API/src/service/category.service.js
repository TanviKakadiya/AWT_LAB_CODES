const db = require("../helper/db.helper");

module.exports = {
  create,
  fetchAll,
  findOne,
  deletecategory,
  update,
};
async function create(params) {
  if (
    await db.Category.findOne({
      where: { category_name: params.category_name }, // params : parameter
    })
  ) {
    return "category " + params.category_name + " is already exists";
  }
  const category = new db.Category(params);

  await category.save();
  return category;
}
async function fetchAll() {
  return await db.Category.findAll();
}
async function findOne(id, callback) { // callback function : 
  getcategory(id)
    .then((response) => {
      return callback(null, response);
    })
    .catch((error) => {
      return callback(error);
    });
}
async function update(id, params) {
  const category = await getcategory(id);
  const nameChanged =
    params.category_name && params.category_name !== category.category_name;
  if (
    nameChanged &&
    (await db.category.findOne({
      where: { category_name: params.category_name },
    }))
  ) {
    return "category with name " + params.category_name + " is already exists";
  }
  Object.assign(category, params);
  await category.save();
  return category;
}
async function deletecategory(id) {
  const category = await getcategory(id);

  if (category.category_status) {
    category.category_status = false;
  } else {
    category.category_status = true;
  }
  await category.save();
  return category;
}
async function getcategory(id) {
  const category = await db.Category.findByPk(id); // find by PK : PK means primary key
  if (!category) return "category not found";
  return category;
}