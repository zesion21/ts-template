/*
 * @Author: zesionlee
 * @Date: 2025-11-14 15:42:04
 * @Description:
 */
const main = async () => {
  console.log("Hello World");
};

main().catch((msg) => {
  console.error(msg);
  process.exit(1);
});
