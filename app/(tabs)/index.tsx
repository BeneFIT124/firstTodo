
import { createHomeStyles } from "@/assets/styles/home.styles";
import EmptyState from "@/components/EmptyStates";
import Header from "@/components/Header";
import LoadingSpinner from "@/components/LoadingSpinner";
import TodoInput from "@/components/TodoInput";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Alert, FlatList, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Todo = Doc<"todos"> //создаем тип данных из чего у нас состоит одна привычка
export default function Index() { // просто запуск основной функции для того что бы что то показать
  const { colors } = useTheme(); // создаем переменную в которой хранятся цвета

  const [editingId, setEditingId] = useState<Id<"todos"> | null>(null); // создаем пременную для хранения айди и функцию которая его получает 
  const [editText, setEditText] = useState(""); // создаем пременную для хранения текста и функцию которая его получает

  const homeStyles = createHomeStyles(colors); //создаем переменную стиля в зависимости от цветов

  const todos = useQuery(api.todos.getTodos) // переменная хранит массив задач
  const toggleTodo = useMutation(api.todos.toggleTodo)// переменная хранит функцию переключения туд в бекенде
  const deleteTodo = useMutation(api.todos.deleteTodo)// переменная хранит функцию удаления туду с бекенда
  const updateTodo = useMutation(api.todos.updateTodo)// переменная хранит функцию изменения туду в бекенде

  const isLoading = todos == undefined// пременная булевая которая определяет являются ли туду неопределенными

  if (isLoading) return <LoadingSpinner />// если переменная выше тру то показывается компонент закгрузки

  const handleToggleTodo = async (id: Id<"todos">) => { // пременная которая хранит функцию чего?
    try { // обычный трай для проверки на ошибки
      await toggleTodo({ id })// переключает выполенение туду по айди
    } catch (error) {// для трая нужен кетч ошибки
      console.log("Error toggling todo", error);// вывод в консоль ошибки
      Alert.alert("Error", "Failed to toggle todo")// вывод на экран пользователю ошбики
    }
  }

  const handleDeleteTodo = async (id: Id<"todos">) => {// переменная которая хранит функцию удаления и принимает айдишник выбранной туду 
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [// вывод на экран пользовтелю подтверждения удаления
      { text: "Cancel", style: "cancel" },// кнопка отмены 
      { text: "Delete", style: "destructive", onPress: () => deleteTodo({ id }) },// кнопка удаления с функцией по нажатию удалить туду с таким айди
    ])
  }

  const handleEditTodo = (todo: Todo) => {// переменная которая принимает функцию выбора туду для изменения ну и соответсвенно принимает туду целиком
    setEditText(todo.text)// берем текст для изменения
    setEditingId(todo._id)// берем айди того что будем изменять

  }

  const handleSaveEdit = async () => {// переменная функции сохранения изменений
    if (editingId) {// если айди имеется меняем че то если нету то нет
      try {
        await updateTodo({ id: editingId, text: editText.trim() })// выполняем функцию обновления туду с выбранным айди и текст тсавим новый без пробелов
        setEditingId(null)// говорим что мы не меняем никакой туду по айди 
        setEditText("")//обнуляем переменную текста для дальнейшей работы
      } catch (error) {
        console.log("Error updating todo",error);
        Alert.alert("Error","Failed to update todo")
      }
    }
  }

  const handleCancelEdit = () => {// функция отмены изменения 
    setEditingId(null)// говорим что мы не меняем никакой туду по айди 
        setEditText("")//обнуляем переменную текста для дальнейшей работы
  }

  const renderTodoItem = ({ item }: { item: Todo }) => {//пременная фукнции обработки туду по структуре и типам
    const isEditing = editingId === item._id// переменная хранит булево значение редактируется ли данная переменная
    return (// возрвращаем вывод 
      <View style={homeStyles.todoItemWrapper}>
        <LinearGradient
          colors={colors.gradients.surface}
          style={homeStyles.todoItem}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableOpacity
            style={homeStyles.checkbox}
            activeOpacity={0.7}
            onPress={() => handleToggleTodo(item._id)}
          >
            <LinearGradient
              colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}//
              style={[//
                homeStyles.checkboxInner,//
                { borderColor: item.isCompleted ? "transparent" : colors.border },//

              ]}
            >
              {item.isCompleted && <Ionicons name="checkmark" size={18}//
                color="fff" />}
            </LinearGradient>
          </TouchableOpacity>
          {isEditing ? (//
            <View style={homeStyles.editContainer}>
              <TextInput
                style={homeStyles.editInput}//
                value={editText}//
                onChangeText={setEditText}//
                autoFocus//
                multiline//
                placeholder="Edit your todo..."//
                placeholderTextColor={colors.textMuted}//
              />
              <View style={homeStyles.editButtons}>
                <TouchableOpacity onPress={handleSaveEdit} activeOpacity={0.8}>
                  <LinearGradient colors= {colors.gradients.success} style= {homeStyles.editButton}>
                    <Ionicons name="checkmark" size={16} color="#fff"/>
                    <Text style={homeStyles.editButtonText}>Save</Text>
                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleCancelEdit} activeOpacity={0.8}>
                  <LinearGradient colors= {colors.gradients.muted} style= {homeStyles.editButton}>
                    <Ionicons name="close" size={16} color="#fff"/>
                    <Text style={homeStyles.editButtonText}>Cancel</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>

          ): ( 
            <View style={homeStyles.todoTextContainer}>
            <Text
              style={[
                homeStyles.todoText,
                item.isCompleted && { //
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                  opacity: 0.6,
                },
              ]}
            >
              {item.text}
            </Text>

            <View style={homeStyles.todoActions}>
              <TouchableOpacity onPress={() => handleEditTodo(item)} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.warning} style={homeStyles.actionButton}>
                  <Ionicons name="pencil" size={14} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteTodo(item._id)} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.danger} style={homeStyles.actionButton}>
                  <Ionicons name="trash" size={14} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
          )}
        </LinearGradient>
      </View>
    )
  }

  return (
    <LinearGradient colors={colors.gradients.background} style={homeStyles.
      container}>
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyles.safeArea}>
        <Header />

        <TodoInput />

        <FlatList // не пон как работает он 
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item._id}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          ListEmptyComponent={<EmptyState />}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}
