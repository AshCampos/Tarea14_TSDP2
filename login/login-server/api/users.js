const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Users = require('../models/users');

router.get('/', async (_, res) => {
  const users = await Users.find({});
  return res.send(users);
});

router.get('/:id', async (req, res) => {
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send({
      error: 'id invalid',
    });
  }

  const user = await Users.findById(id);

  if (!user) {
    return res.status(404).send({
      message: 'user not found',
    });
  } else {
    return res.send(user);
  }
  return res.status
});

// Tarea 14.
// Considerar: códigos http, errores
//POST
router.post('/', async () => {
   try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send({ error: 'data is required' });
    }
    const nuevoUser = new Users({ name, email, password });
    await nuevoUser.save();

    return res.status(201).send(nuevoUser);
  } catch (error) {
    return res.status(500).send({ error: 'error, user not created' });
  }


});

//PUT
router.put('/:id', async () => {
   const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send({ error: 'ID invalid' });
  }

  try {
    const actualizarUser = await Users.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true, //se validan los datos 
    });

    if (!actualizarUser) {
      return res.status(404).send({ message: 'user not found' });
    }

    return res.status(200).send(actualizarUser);
  } catch (error) {
    return res.status(500).send({ error: 'error, user not updated' });
  }

});

//DELETE
router.delete('/:id', async () => {
   const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send({ error: 'ID invalid' });
  }

  try {
    const eliminarUser = await Users.findByIdAndDelete(id);
    if (!eliminarUser) {
      return res.status(404).send({ message: 'user not found' });
    }
    return res.status(200).send({ message: 'user deleted succesfully' });
  } catch (error) {
    return res.status(500).send({ error: 'error, user not deleted' });
  }

});

module.exports = router;
