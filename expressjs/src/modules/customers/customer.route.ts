import { Router } from "express";
import { customerController } from "./customer.controller";

const router = Router();

//> Insert data using post method
router.post("/", customerController.createCustomer);

//> Display all data of customers
router.get("/", customerController.getAllCustomers);

//> get/find single customer
//- Always write params after (:) symbol. Here id is a params.
router.get("/:id", customerController.getSingleCustomer);

//> update customer informations
router.put("/:id", customerController.updateCustomerInfo);

//> delete customer
router.delete("/:id", customerController.deleteCustomer);

export const customerRoute = router;
