package com.My_project.My_project.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import com.My_project.My_project.document.User;

@Repository
public interface UserRepository extends MongoRepository<User, String> {

}
